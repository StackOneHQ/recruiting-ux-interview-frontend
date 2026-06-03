import React from 'react';
import { cn } from './utils';

type Variant = 'outline' | 'primary';

const base =
  'inline-flex items-center gap-1.5 rounded border px-3 py-2 text-sm shadow-button transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  outline: 'border-ink-200 bg-white text-ink hover:border-ink-300',
  primary: 'border-ink-200 bg-ink-950 text-white hover:opacity-95'
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export function Button({ variant = 'outline', className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };

export function LinkButton({ variant = 'outline', className, ...props }: LinkButtonProps) {
  return <a className={cn(base, variants[variant], className)} {...props} />;
}
