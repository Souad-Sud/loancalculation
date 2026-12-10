
"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/data/navbar";
import Link from "next/link";
import Logo from "../Logo";
import { MobileNavigation } from "../MobileNavigation";

const NavbarContent = () => {
  const pathname = usePathname();

  return (
    <nav className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <div className="shrink-0">
        <Logo />
      </div>

      {/* Desktop navigation */}
      <div className="hidden lg:block">
        <ul className="flex items-center gap-5 text-sm font-semibold tracking-wider xl:gap-8 xl:text-base">
          {navigationLinks.map((link, index) => {
            const isActive = pathname === link.href;

            return (
              <li key={`${link.href}-${index}`}>
                <Link
                  href={link.href}
                  className={`
                    relative inline-block uppercase transition-all duration-300
                    ${
                      link.name === "Log in" ||
                      link.name === "Start for free"
                        ? link.className
                        : `
                          ${link.className}
                          ${
                            isActive
                              ? "font-bold text-[#F9A8D4] hover:text-white"
                              : "text-neutral-400 hover:text-white"
                          }
                        `
                    }
                  `}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile and tablet navigation */}
      <div className="block lg:hidden">
        <MobileNavigation links={navigationLinks} />
      </div>
    </nav>
  );
};

const Navbar = () => {
  return (
    <Suspense fallback={<div className="h-16 w-full" />}>
      {/* The Suspense boundary allows Next.js to handle that runtime-dependent part without blocking the whole page. */}
      <NavbarContent />
    </Suspense>
  );
};

export default Navbar;
