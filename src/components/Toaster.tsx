import React, { useEffect, useRef, useState } from 'react';
import { onToast } from '../toast';

export function Toaster() {
  const [toast, setToast] = useState<{ msg: string; id: number } | null>(null);
  const counter = useRef(0);

  useEffect(() => {
    return onToast((msg) => {
      counter.current += 1;
      setToast({ msg, id: counter.current });
    });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast?.id]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 right-4 flex items-center gap-2 rounded-lg border border-error/20 bg-white px-4 py-3 text-sm text-error-foreground shadow-tooltip">
      <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-error" />
      {toast.msg}
    </div>
  );
}
