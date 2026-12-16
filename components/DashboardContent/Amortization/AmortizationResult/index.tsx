type AmortizationResultProps = {
  monthly: number;
};

export default function AmortizationResult({
  monthly,
}: AmortizationResultProps) {
  return (
    <div className="mt-8 bg-purple-500/10 rounded-xl p-5">
      <p className="text-purple-300 text-sm">
        Monthly amortization
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {Math.round(monthly).toLocaleString("sv-SE")} kr
      </h2>
    </div>
  );
}