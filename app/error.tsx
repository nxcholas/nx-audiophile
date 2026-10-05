"use client";

import Button from "./components/Button";

function Error({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <div className="nx-container flex flex-col items-center gap-6 py-30 text-center lg:py-40">
      <h1 className="nx-h2">Something went wrong</h1>
      <p className="max-w-111 text-nx-neutral-black/50">
        We could not load this page. Please try again.
      </p>
      <Button variant="primary" onClick={unstable_retry} className="mt-2">
        Try again
      </Button>
    </div>
  );
}

export default Error;
