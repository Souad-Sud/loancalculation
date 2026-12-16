import CalculatorGrid from "@/components/DashboardContent/CalculatorGrid";
import DashboardWelcome from "@/components/DashboardContent/DashboardWelcome";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <DashboardWelcome />
      <CalculatorGrid />
    </div>
  );
}
