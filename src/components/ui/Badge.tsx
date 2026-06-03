import React from 'react';
import { cn } from './utils';

export type Tone = 'success' | 'warning' | 'error' | 'neutral';

const tones: Record<Tone, string> = {
  success: 'bg-success-background text-success-foreground',
  warning: 'bg-warning-background text-warning-foreground',
  error: 'bg-error-background text-error-foreground',
  neutral: 'bg-ink-100 text-ink-600'
};

type Props = {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
};

export function Badge({ tone = 'neutral', className, children }: Props) {
  return (
    <span className={cn('inline-block rounded-sm px-2 py-0.5 text-xs font-medium', tones[tone], className)}>
      {children}
    </span>
  );
}
