import React from 'react';
import { cn } from './utils';

type Props = React.SelectHTMLAttributes<HTMLSelectElement>;

const base =
  'rounded border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 shadow-button focus:border-primary/40 focus:outline-none';

export function Select({ className, children, ...props }: Props) {
  return (
    <select className={cn(base, className)} {...props}>
      {children}
    </select>
  );
}
