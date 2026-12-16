type BankCardProps = {
  name: string;
  rate: number;
  loan: number;
  onRateChange: (rate: number) => void;
};

export default function BankCard({
  name,
  rate,
  loan,
  onRateChange,
}: BankCardProps) {
  const monthlyInterest = (loan * rate) / 100 / 12;

  return (
    <div className="border border-white/10 rounded-xl p-5">
      <h3 className="font-semibold">{name}</h3>

      <label className="block text-sm text-neutral-400 mt-4">
        Your offered interest rate (%)
      </label>

      <input
        type="number"
        step="0.01"
        value={rate}
        onChange={(e) => onRateChange(Number(e.target.value))}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-3"
      />

      <p className="text-sm text-neutral-400 mt-4">
        Estimated monthly interest
      </p>

      <p className="text-xl font-bold text-purple-400 mt-1">
        {Math.round(monthlyInterest).toLocaleString("sv-SE")} kr
      </p>
    </div>
  );
}