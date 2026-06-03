import React from 'react';
import type { LogEntry } from '../api';

type Props = {
  log: LogEntry;
  rowStyle: React.CSSProperties;
  onSelect: (log: LogEntry) => void;
  formatTime: (iso: string) => string;
};

function statusColor(code: number) {
  if (code < 300) return '#16a34a';
  if (code < 400) return '#ca8a04';
  return '#dc2626';
}

function LogRowInner({ log, rowStyle, onSelect, formatTime }: Props) {
  return (
    <tr style={rowStyle} onClick={() => onSelect(log)}>
      <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: 12 }}>{log.id}</td>
      <td style={{ padding: '8px 12px' }}>{formatTime(log.timestamp)}</td>
      <td style={{ padding: '8px 12px', fontWeight: 600 }}>{log.method}</td>
      <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: 12 }}>{log.path}</td>
      <td style={{ padding: '8px 12px' }}>{log.provider}</td>
      <td style={{ padding: '8px 12px', color: statusColor(log.statusCode), fontWeight: 700 }}>
        {log.statusCode}
      </td>
      <td style={{ padding: '8px 12px' }}>{log.durationMs} ms</td>
    </tr>
  );
}

export const LogRow = React.memo(LogRowInner);
