import SubNavbar from "@/components/SubNavigation";

export default function FinancialGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SubNavbar />
      {children}
    </>
  );
}
