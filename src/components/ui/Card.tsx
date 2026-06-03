import React from 'react';
import { cn } from './utils';

type Props = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: Props) {
  return (
    <div
      className={cn('overflow-hidden rounded-lg border border-ink-200 bg-white shadow-card', className)}
      {...props}
    />
  );
}
