import React, { useEffect, useState } from 'react';
import { fetchAllLogs, fetchFacets, API_DOCS_URL } from './api';
import type { LogEntry } from './api';
import { LogRow } from './components/LogRow';
import { DetailModal } from './components/DetailModal';
import { Toaster } from './components/Toaster';

const selectClass =
  'rounded border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 shadow-button focus:border-primary/40 focus:outline-none';

export default function App() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]);
  const [facets, setFacets] = useState<any>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [providerFilter, setProviderFilter] = useState('all');
  const [sortBy, setSortBy] = useState('timestamp');

  const [page, setPage] = useState(1);
  const pageSize = 25;

  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  useEffect(() => {
    fetchAllLogs().then(setLogs);
    fetchFacets().then(setFacets);
  }, []);

  useEffect(() => {
    fetchAllLogs().then(setLogs);
  }, [searchTerm]);

  useEffect(() => {
    let result = logs;

    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      result = result.filter(
        (l) =>
          l.path.toLowerCase().includes(s) ||
          l.provider.toLowerCase().includes(s) ||
          l.requestId.toLowerCase().includes(s) ||
          l.accountId.toLowerCase().includes(s)
      );
    }
    if (statusFilter !== 'all') {
      result = result.filter((l) => String(l.statusCode) === statusFilter);
    }
    if (methodFilter !== 'all') {
      result = result.filter((l) => l.method === methodFilter);
    }
    if (providerFilter !== 'all') {
      result = result.filter((l) => l.provider === providerFilter);
    }

    result = [...result].sort((a, b) => {
      const key = sortBy as keyof LogEntry;
      if (a[key] < b[key]) return 1;
      if (a[key] > b[key]) return -1;
      return 0;
    });

    setFilteredLogs(result);
  }, [logs, searchTerm, statusFilter, methodFilter, providerFilter, sortBy]);

  const errorCount = filteredLogs.filter((l) => l.statusCode >= 400).length;
  const avgDuration =
    filteredLogs.length > 0
      ? Math.round(filteredLogs.reduce((sum, l) => sum + l.durationMs, 0) / filteredLogs.length)
      : 0;

  const totalPages = Math.ceil(filteredLogs.length / pageSize) || 1;
  const start = (page - 1) * pageSize;
  const pageLogs = filteredLogs.slice(start, start + pageSize);

  const formatTime = (iso: string) => new Date(iso).toLocaleString();

  return (
    <div className="mx-auto max-w-[1100px] px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-medium text-ink">Request Logs Explorer</h1>
        <a
          href={API_DOCS_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-ink-200 bg-white px-3 py-2 text-sm text-ink shadow-button hover:border-ink-300"
        >
          API docs
          <span aria-hidden className="text-ink-400">↗</span>
        </a>
      </div>
      <p className="mt-1 flex items-center gap-3 text-base text-ink-450">
        <span>{filteredLogs.length} logs</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-error" />
          {errorCount} errors
        </span>
        <span>avg {avgDuration} ms</span>
      </p>

      <div className="my-4 flex flex-wrap gap-2">
        <input
          placeholder="Search path, provider, request id..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="min-w-[220px] flex-1 rounded border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-300 shadow-button focus:border-primary/40 focus:shadow-active-focus focus:outline-none"
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass}>
          <option value="all">All statuses</option>
          {facets &&
            facets.statusCodes.map((c: number, i: number) => (
              <option key={i} value={String(c)}>
                {c}
              </option>
            ))}
        </select>
        <select value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)} className={selectClass}>
          <option value="all">All methods</option>
          {facets &&
            facets.methods.map((m: string, i: number) => (
              <option key={i} value={m}>
                {m}
              </option>
            ))}
        </select>
        <select value={providerFilter} onChange={(e) => setProviderFilter(e.target.value)} className={selectClass}>
          <option value="all">All providers</option>
          {facets &&
            facets.providers.map((p: string, i: number) => (
              <option key={i} value={p}>
                {p}
              </option>
            ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
          <option value="timestamp">Newest</option>
          <option value="durationMs">Slowest</option>
          <option value="statusCode">Status</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border border-ink-200 bg-white shadow-card">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-ink-200 text-left text-xs font-medium uppercase tracking-wide text-ink-600">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Path</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Duration</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {pageLogs.map((log, index) => (
              <LogRow key={index} log={log} onSelect={(l) => setSelectedLog(l)} formatTime={formatTime} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center gap-3 text-sm text-ink-600">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="rounded border border-ink-200 bg-white px-3 py-1.5 text-ink shadow-button hover:border-ink-300"
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="rounded border border-ink-200 bg-white px-3 py-1.5 text-ink shadow-button hover:border-ink-300"
        >
          Next
        </button>
      </div>

      {selectedLog && <DetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />}

      <Toaster />
    </div>
  );
}
