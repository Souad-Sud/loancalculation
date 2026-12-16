
type DownPaymentFormulaProps = {
  price: number;
  percentage: number;
  money: (value: number) => string;
};

export default function DownPaymentFormula({
  price,
  percentage,
  money,
}: DownPaymentFormulaProps) {
  const deposit = (price * percentage) / 100;
  const mortgage = price - deposit;
  const mortgagePercentage = 100 - percentage;

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-[#12101B] p-6">
      <h2 className="text-xl font-semibold text-white">
        Down Payment Calculation Formula
      </h2>

      <p className="mt-3 text-sm text-neutral-400">
        Your down payment is calculated using the property price
        and the deposit percentage.
      </p>

      <div className="mt-6 space-y-5 text-sm">
        <div>
          <h3 className="font-semibold text-purple-400">
            1. Deposit Amount
          </h3>
          <p className="mt-2 text-neutral-300">
            Property Price × Deposit Percentage ÷ 100
          </p>
          <p className="mt-1 text-white">
            {money(price)} × {percentage}% ÷ 100 ={" "}
            {money(deposit)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-purple-400">
            2. Remaining Mortgage
          </h3>
          <p className="mt-2 text-neutral-300">
            Property Price − Deposit Amount
          </p>
          <p className="mt-1 text-white">
            {money(price)} − {money(deposit)} ={" "}
            {money(mortgage)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-purple-400">
            3. Mortgage Percentage
          </h3>
          <p className="mt-2 text-neutral-300">
            100% − Deposit Percentage
          </p>
          <p className="mt-1 text-white">
            100% − {percentage}% = {mortgagePercentage}%
          </p>
        </div>
      </div>
    </div>
  );
}
