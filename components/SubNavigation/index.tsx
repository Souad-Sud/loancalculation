"use client";

import { Suspense } from "react";
import { subnavigation } from "@/data/sub-navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SubNavbarContent = () => {
  const pathname = usePathname();

  return (
    <nav>
      <ul className="flex flex-wrap items-center justify-center gap-8">
        {subnavigation.map((link) => {
          const isActive = pathname === link.href;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`pb-2 text-s font-medium transition-colors ${
                  isActive
                    ? "border-b-2 border-primary text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

const SubNavbar = () => {
  return (
    <Suspense fallback={<div className="h-10" />}>
      <SubNavbarContent />
    </Suspense>
  );
};

export default SubNavbar;
