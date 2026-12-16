import DashboardBrand from "../DashboardBrand";
import DashboardNavigation from "../DashboardNavigation";

export default function DashboardSidebar() {
  return (
    <aside className="w-full border-b border-white/10 bg-[#100E18] lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <DashboardBrand />
      <DashboardNavigation />
      <div className="hidden border-t border-white/10 p-5 lg:block">
        <p className="text-xs text-neutral-500">Plan your next home purchase</p>

        <p className="mt-2 text-sm text-purple-300">Your home finance tools</p>
      </div>
    </aside>
  );
}
