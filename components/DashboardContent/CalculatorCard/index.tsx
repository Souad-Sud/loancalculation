import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type CalculatorCardProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
};

export default function CalculatorCard({
  title,
  description,
  href,
  icon: Icon,
}: CalculatorCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-white/10 bg-[#12101B] p-6 transition hover:border-purple-500/60 hover:bg-[#191525]"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-purple-500/15 p-3">
          <Icon className="h-6 w-6 text-purple-400" />
        </div>

        <ArrowUpRight className="h-5 w-5 text-neutral-500 transition group-hover:text-purple-400" />
      </div>

      <h3 className="mt-6 font-semibold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-neutral-400">{description}</p>

      <p className="mt-6 text-sm text-purple-400">Open calculator →</p>
    </Link>
  );
}
