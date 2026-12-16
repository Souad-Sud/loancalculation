type MonthlyCostResultProps = {
  total: number;
};

export default function MonthlyCostResult({
  total,
}: MonthlyCostResultProps) {
  return (
    <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
      <p className="text-purple-300 text-sm">
        Total monthly cost
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {total.toLocaleString("sv-SE")} kr
      </h2>
    </div>
  );
}