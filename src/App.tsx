import React, { useEffect, useState } from 'react';
import { fetchAllLogs, fetchFacets } from './api';
import type { LogEntry } from './api';
import { LogRow } from './components/LogRow';
import { DetailModal } from './components/DetailModal';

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
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <h1 style={{ fontSize: 24, marginBottom: 4 }}>Request Logs Explorer</h1>
      <p style={{ color: '#64748b', marginTop: 0 }}>
        {filteredLogs.length} logs · {errorCount} errors · avg {avgDuration}ms
      </p>

      <div style={{ display: 'flex', gap: 8, margin: '16px 0', flexWrap: 'wrap' }}>
        <input
          placeholder="Search path, provider, request id..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, minWidth: 220, padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6 }}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '8px' }}>
          <option value="all">All statuses</option>
          {facets &&
            facets.statusCodes.map((c: number, i: number) => (
              <option key={i} value={String(c)}>
                {c}
              </option>
            ))}
        </select>
        <select value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)} style={{ padding: '8px' }}>
          <option value="all">All methods</option>
          {facets &&
            facets.methods.map((m: string, i: number) => (
              <option key={i} value={m}>
                {m}
              </option>
            ))}
        </select>
        <select value={providerFilter} onChange={(e) => setProviderFilter(e.target.value)} style={{ padding: '8px' }}>
          <option value="all">All providers</option>
          {facets &&
            facets.providers.map((p: string, i: number) => (
              <option key={i} value={p}>
                {p}
              </option>
            ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '8px' }}>
          <option value="timestamp">Newest</option>
          <option value="durationMs">Slowest</option>
          <option value="statusCode">Status</option>
        </select>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: 8 }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
            <th style={{ padding: '8px 12px' }}>ID</th>
            <th style={{ padding: '8px 12px' }}>Time</th>
            <th style={{ padding: '8px 12px' }}>Method</th>
            <th style={{ padding: '8px 12px' }}>Path</th>
            <th style={{ padding: '8px 12px' }}>Provider</th>
            <th style={{ padding: '8px 12px' }}>Status</th>
            <th style={{ padding: '8px 12px' }}>Duration</th>
          </tr>
        </thead>
        <tbody>
          {pageLogs.map((log, index) => (
            <LogRow
              key={index}
              log={log}
              rowStyle={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}
              onSelect={(l) => setSelectedLog(l)}
              formatTime={formatTime}
            />
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 16 }}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} style={{ padding: '6px 12px' }}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} style={{ padding: '6px 12px' }}>
          Next
        </button>
      </div>

      {selectedLog && <DetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />}
    </div>
  );
}
