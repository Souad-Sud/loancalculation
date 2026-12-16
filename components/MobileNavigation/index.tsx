"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { NavigationLink } from "@/types/navigationLinks";

type MobileNavigationProps = {
  links: NavigationLink[];
  accountHref: string;
  accountLabel: string;
  isLoggedIn: boolean;
};

export const MobileNavigation = ({
  links,
  accountHref,
  accountLabel,
  isLoggedIn,
}: MobileNavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="relative">
      {/* MENU BUTTON */}
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F9A8D4]/30 bg-[#17111B] text-[#F9A8D4] transition hover:bg-[#2D1A24] focus:outline-none focus:ring-2 focus:ring-[#F9A8D4]"
      >
        {isOpen ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* MOBILE MENU */}
      {isOpen && (
        <div
          id="mobile-navigation-menu"
          className="absolute right-0 top-full z-50 mt-3 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#F9A8D4]/20 bg-[#100C13] p-3 shadow-2xl shadow-black/50"
        >
          <div className="mb-3 border-b border-white/10 px-4 pb-3">
            <span className="text-xs font-bold tracking-[0.2em] text-[#F9A8D4]">
              NAVIGATION
            </span>
          </div>

          <ul className="flex flex-col gap-1">
            {links.map((link, index) => {
              const isActive = pathname === link.href;
              const isCalculator = link.href === "/loan-calculator";

              return (
                <li key={`${link.href}-${index}`}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isCalculator
                        ? `flex items-center justify-between gap-3 rounded-xl px-4 py-3 font-bold transition hover:brightness-110 ${
                            isActive
                              ? "bg-gradient-to-r from-[#F9A8D4] to-[#D98BBE] text-[#170D14] ring-2 ring-[#F9A8D4]/40"
                              : "bg-gradient-to-r from-[#F9A8D4]/80 to-[#D98BBE]/80 text-[#170D14]"
                          }`
                        : `flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition ${
                            isActive
                              ? "bg-[#2D1A24] font-bold text-[#F9A8D4]"
                              : "text-neutral-300 hover:bg-[#2D1A24] hover:text-[#F9A8D4]"
                          }`
                    }
                  >
                    <span className="uppercase tracking-wide">{link.name}</span>
                    {isCalculator && <span aria-hidden="true">↗</span>}
                  </Link>
                </li>
              );
            })}

            {/* PROFILE OR ADMIN */}
            {isLoggedIn && (
              <li>
                <Link
                  href={accountHref}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === accountHref ? "page" : undefined}
                  className={`mt-2 flex items-center justify-between rounded-xl px-4 py-3 font-bold transition ${
                    pathname === accountHref
                      ? "bg-pink-400 text-white"
                      : "bg-purple-700 text-white hover:bg-pink-400"
                  }`}
                >
                  <span>{accountLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            )}
          </ul>

          <div className="mt-3 border-t border-white/10 px-4 pt-3">
            <p className="text-center text-[10px] tracking-widest text-neutral-500">
              SIMPLE · SMART · TRANSPARENT
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
