
type StatCardProps = {
  title: string;
  value: number;
};

export default function StatCard({
  title,
  value,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-lg">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-purple-700">
        {value.toLocaleString("sv-SE")}
      </p>
    </div>
  );
}
