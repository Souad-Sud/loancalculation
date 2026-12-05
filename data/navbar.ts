import { NavigationLink } from "@/types/navigationLinks";


export const navigationLinks: NavigationLink[] = [
  {
    href: "/",
    name: "Home",
    className: "transition-colors hover:text-neutral-950",
  
  },
  {
    href: "/loans",
    name: "Loans",
    className: "transition-colors hover:text-neutral-950",
  },
  {
    href: "/loan-calculator",
    name: "Loan Calculator",
    className:"transition-colors hover:text-neutral-950",
 
  },

  {
    href: "/tax-calculator",
    name: "Tax Calculator",
    className: "transition-colors hover:text-neutral-950",
  },
  {
    href: "/about-us",
    name: "About Us",
    className: "transition-colors hover:text-neutral-950",
  },

   {
    href: "/auth/login",
    name: "Log in",
    className:
      "rounded-full border border-purple-300 px-5 py-2.5 text-purple-300 transition-all hover:bg-purple-300/10 hover:text-purple-200",
  },
  {
    href: "/start-your-counting",
    name: "Start for free",
    className:
      "rounded-full bg-purple-300 px-5 py-2.5 font-semibold text-purple-950 shadow-md shadow-purple-500/20 transition-all hover:scale-105 hover:bg-purple-200",
  },
];

