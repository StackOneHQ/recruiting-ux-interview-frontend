import React from 'react';
import { cn } from './utils';

type Props = React.InputHTMLAttributes<HTMLInputElement>;

const base =
  'rounded border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-300 shadow-button focus:border-primary/40 focus:shadow-active-focus focus:outline-none';

export function TextInput({ className, ...props }: Props) {
  return <input className={cn(base, className)} {...props} />;
}
