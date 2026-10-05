"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Hamburger menu for mobile and tablet. `children` is the menu content, rendered under the header.
// Must sit inside a positioned header: the panel is placed against its bottom edge.
function MobileMenu({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="-m-2 block cursor-pointer p-2"
      >
        <Image src={"/icons/icon-hamburger.svg"} width={16} height={15} alt="" />
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden
            className="fixed inset-0 -z-10 bg-black/40"
            onClick={() => setIsOpen(false)}
          />
          <nav
            id="mobile-menu"
            aria-label="Categories"
            className="absolute inset-x-0 top-full rounded-b-lg bg-nx-neutral-white text-nx-neutral-black"
            // Close once a link in the menu is followed.
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) setIsOpen(false);
            }}
          >
            {children}
          </nav>
        </>
      )}
    </div>
  );
}

export default MobileMenu;
