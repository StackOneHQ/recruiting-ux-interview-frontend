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
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: 8,
          padding: 24,
          width: 640,
          maxHeight: '80vh',
          overflow: 'auto'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>{log.id}</h2>
          <div onClick={onClose} style={{ cursor: 'pointer', fontSize: 20 }}>
            ✕
          </div>
        </div>
        {loading && <div>Loading details...</div>}
        {!loading && details && (
          <pre style={{ fontSize: 12, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {JSON.stringify(details, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
