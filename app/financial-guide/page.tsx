import FinancialGuide from "@/components/FinancialGuide";
import HouseTypeGrid from "@/components/HouseTypeGrid.tsx";
 
const FinanceGuidesPage = () => {
  return (
    <div className="min-h-screen bg-[#08070D] text-white px-6 py-10">
      <HouseTypeGrid />
      <FinancialGuide />
    </div>
  );
};

export default FinanceGuidesPage;