
"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/data/navbar";
import Link from "next/link";
import Logo from "../Logo";
import { MobileNavigation } from "../MobileNavigation";
import { createClient } from "@/lib/supabase/client";

const NavbarContent = () => {
  const pathname = usePathname();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!mounted) return;

      if (!user) {
        setIsLoggedIn(false);
        setIsAdmin(false);
        return;
      }

      setIsLoggedIn(true);

      const { data: admin } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (mounted) {
        setIsAdmin(!!admin);
      }
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setIsLoggedIn(false);
        setIsAdmin(false);
      } else {
        setIsLoggedIn(true);
        checkUser();
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const accountHref = isAdmin ? "/admin" : "/profile";
  const accountLabel = isAdmin ? "Admin" : "Profile";

  // Hide login and registration links when logged in
  const filteredLinks = navigationLinks.filter((link) => {
    if (
      isLoggedIn &&
      (link.name === "Log in" || link.name === "Start for free")
    ) {
      return false;
    }

    return true;
  });

  return (
    <nav className="flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <div className="shrink-0">
        <Link href="/" aria-label="Go to homepage">
          <Logo />
        </Link>
      </div>

      {/* Desktop navigation */}
      <div className="hidden lg:block">
        <ul className="flex items-center gap-5 text-sm font-semibold tracking-wider xl:gap-8 xl:text-base">
          {filteredLinks.map((link, index) => {
            const isActive = pathname === link.href;

            return (
              <li key={`${link.href}-${index}`}>
                <Link
                  href={link.href}
                  className={`
                    relative inline-block uppercase transition-all duration-300
                    ${
                      link.name === "Log in" || link.name === "Start for free"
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

          {/* Account link */}
          {isLoggedIn && (
            <li>
              <Link
                href={accountHref}
                className={`rounded-full px-5 py-2 font-semibold transition-all ${
                  pathname === accountHref
                    ? "bg-pink-400 text-white"
                    : "bg-purple-600 text-white hover:bg-pink-400"
                }`}
              >
                {accountLabel}
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* Mobile navigation */}
      <div className="block lg:hidden">
        <MobileNavigation
          links={filteredLinks}
          accountHref={accountHref}
          accountLabel={accountLabel}
          isLoggedIn={isLoggedIn}
        />
      </div>
    </nav>
  );
};

const Navbar = () => {
  return (
    <Suspense fallback={<div className="h-16 w-full" />}>
      <NavbarContent />
    </Suspense>
  );
};

export default Navbar;
