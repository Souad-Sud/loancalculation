import TaxNavigation from "@/components/TaxGuide/TaxNavigation";
import TaxSections from "@/components/TaxGuide/TaxSections";

export default function TaxCalculatorPage() {
  return (
    <div className="min-h-full">
      <TaxNavigation />
      <TaxSections />
    </div>
  );
}