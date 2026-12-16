import DashboardSidebar from "@/components/DashboardContent/DashboardSideBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#08070D] text-white lg:flex">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}
