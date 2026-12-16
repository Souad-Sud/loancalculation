import { calculators } from "@/data/dashboard-calculation";
import CalculatorCard from "../CalculatorCard";

export default function CalculatorGrid() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold">Your calculators</h2>

        <p className="mt-2 text-sm text-neutral-400">
          Select a calculator from the cards or the sidebar.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {calculators.map((item) => (
          <CalculatorCard
            key={item.title}
            title={item.title}
            description={item.description}
            href={item.href}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}
