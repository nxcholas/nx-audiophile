"use client";

import { useRouter } from "next/navigation";

type GoBackProps = {
  // Where to go when there is no history to go back to, e.g. the page was opened in a new tab.
  fallbackHref: string;
  className?: string;
};

function GoBack({ fallbackHref, className = "" }: GoBackProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.push(fallbackHref);
        }
      }}
      className={`cursor-pointer text-nx-neutral-black/50 transition-colors hover:text-primary ${className}`}
    >
      Go Back
    </button>
  );
}

export default GoBack;
