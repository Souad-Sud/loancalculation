import StatCard from "../StatCard";

type AdminStatsProps = {
  totalUsers: number;
  totalDownPayments: number;
  totalMortgages: number;
};

export default function AdminStats({
  totalUsers,
  totalDownPayments,
  totalMortgages,
}: AdminStatsProps) {
  return (
    <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
      <StatCard
        title="Total Users"
        value={totalUsers}
      />

      <StatCard
        title="Down Payment Calculations"
        value={totalDownPayments}
      />

      <StatCard
        title="Mortgage Calculations"
        value={totalMortgages}
      />
    </div>
  );
}
