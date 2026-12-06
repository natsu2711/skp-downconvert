'use client';

import React, { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('SKP Downconvert boundary caught:', error);
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
      <div className="cad-card max-w-md rounded-2xl p-7 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/12 text-destructive">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-xl font-bold">
          Workspace Recovery Needed
        </h2>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">
          A browser extension or auto-translation modified the page while converting.
          Click below to restore the workspace safely — or use our built-in language
          switcher in the top bar.
        </p>
        <div className="mt-5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 text-xs font-bold text-white transition-opacity hover:opacity-90"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Restore Workspace
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-10 cursor-pointer items-center rounded-xl border border-border bg-background px-4 text-xs font-semibold text-foreground hover:bg-muted"
          >
            Reload Page
          </button>
        </div>
      </div>
    </div>
  );
}
