import React from 'react';
import type { LogEntry } from '../api';

type Props = {
  log: LogEntry;
  onSelect: (log: LogEntry) => void;
  formatTime: (iso: string) => string;
};

function statusBadge(code: number) {
  if (code < 300) return 'bg-success-background text-success-foreground';
  if (code < 400) return 'bg-warning-background text-warning-foreground';
  return 'bg-error-background text-error-foreground';
}

function LogRowInner({ log, onSelect, formatTime }: Props) {
  return (
    <tr
      onClick={() => onSelect(log)}
      className="border-b border-ink-100 last:border-b-0 hover:bg-ink-50 cursor-pointer transition-colors"
    >
      <td className="px-4 py-2.5 font-mono text-xs text-ink-600">{log.id}</td>
      <td className="px-4 py-2.5 text-ink-900 whitespace-nowrap">{formatTime(log.timestamp)}</td>
      <td className="px-4 py-2.5">
        <span className="font-mono text-xs font-semibold text-ink-800">{log.method}</span>
      </td>
      <td className="px-4 py-2.5 font-mono text-xs text-ink-900">{log.path}</td>
      <td className="px-4 py-2.5 text-ink-900">{log.provider}</td>
      <td className="px-4 py-2.5">
        <span className={`inline-block rounded-sm px-2 py-0.5 text-xs font-medium ${statusBadge(log.statusCode)}`}>
          {log.statusCode}
        </span>
      </td>
      <td className="px-4 py-2.5 text-ink-600 tabular-nums">{log.durationMs} ms</td>
    </tr>
  );
}

export const LogRow = React.memo(LogRowInner);
