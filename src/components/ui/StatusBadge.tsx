import React from 'react';
import { Badge, type Tone } from './Badge';

function toneForStatus(code: number): Tone {
  if (code < 300) return 'success';
  if (code < 400) return 'warning';
  return 'error';
}

export function StatusBadge({ code }: { code: number }) {
  return <Badge tone={toneForStatus(code)}>{code}</Badge>;
}
