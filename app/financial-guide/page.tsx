// import FinancialGuide from "@/components/FinancialGuide";
// import IntroductionToFinancialGuide from "@/components/FinancialGuide/IntroductionToFinancialGuide";
// import HouseTypeGrid from "@/components/HouseTypeGrid.tsx";
// import SubNavbar from "@/components/SubNavigation";

import IntroductionToFinancialGuide from "@/components/FinancialGuide/IntroductionToFinancialGuide";

// const FinanceGuidesPage = () => {
//   return (
//     <div className="min-h-screen bg-[#08070D] text-white px-6 py-10">
//       <SubNavbar/>
//       <IntroductionToFinancialGuide/>
//       <HouseTypeGrid />
//       <FinancialGuide />
//     </div>
//   );
// };

// export default FinanceGuidesPage;

export default function FinancialGuidePage() {
  return (
    <main className="flex flex-1 flex-col">
      <IntroductionToFinancialGuide />
    </main>
  );
}
