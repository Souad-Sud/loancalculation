
type OperatingCostResultProps = {
  total: number;
};

export default function OperatingCostResult({
  total,
}: OperatingCostResultProps) {
  return (
    <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
      <p className="text-purple-300 text-sm">
        Total running costs
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {total.toLocaleString("sv-SE")} kr/month
      </h2>
    </div>
  );
}
