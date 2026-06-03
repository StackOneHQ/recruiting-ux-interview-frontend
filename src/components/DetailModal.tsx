import React, { useEffect, useState } from 'react';
import { fetchLogDetails } from '../api';
import type { LogEntry } from '../api';

type Props = {
  log: LogEntry;
  onClose: () => void;
};

export function DetailModal({ log, onClose }: Props) {
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchLogDetails(log.id).then((d) => {
      setDetails(d);
      setLoading(false);
    });
  }, [log.id]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-[640px] overflow-auto rounded-lg border border-ink-200 bg-white p-6 shadow-tooltip"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-mono text-base font-medium text-ink">{log.id}</h2>
          <div onClick={onClose} className="cursor-pointer text-lg text-ink-600 hover:text-ink">
            ✕
          </div>
        </div>
        {loading && <div className="text-sm text-ink-600">Loading details...</div>}
        {!loading && details && (
          <pre className="whitespace-pre-wrap break-words rounded border border-ink-200 bg-ink-50 p-3 font-mono text-xs text-ink-900">
            {JSON.stringify(details, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
