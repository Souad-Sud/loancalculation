
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#08070D] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

        {/* Copyright */}
        <p className="text-sm text-neutral-500">
          © 2026 | SOUAD tAKI HÄRJERUD | Final project | All rights reserved.
        </p>

        {/* Footer links */}
        <div className="flex items-center gap-6 text-sm text-neutral-400">
          <Link
            href="/"
            className="transition-colors hover:text-[#F9A8D4]"
          >
            Home
          </Link>

          <Link
            href="/about-us"
            className="transition-colors hover:text-[#F9A8D4]"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="transition-colors hover:text-[#F9A8D4]"
          >
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
