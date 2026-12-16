type MortgageFormulaProps = {
  price: number;
  depositPercentage: number;
  interest: number;
  years: number;
  money: (value: number) => string;
};

export default function MortgageFormula({
  price,
  depositPercentage,
  interest,
  years,
  money,
}: MortgageFormulaProps) {
  const deposit = price * (depositPercentage / 100);
  const loan = Math.max(0, price - deposit);

  const monthlyInterest = (loan * (interest / 100)) / 12;

  const monthlyPrincipal =
    years > 0 ? loan / (years * 12) : 0;

  const monthlyPayment = monthlyInterest + monthlyPrincipal;

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-[#12101B] p-6">
      <h2 className="text-xl font-semibold text-white">
        Mortgage Calculation Formula
      </h2>

      <p className="mt-3 text-sm text-neutral-400">
        Your mortgage is calculated using the property price, deposit,
        interest rate, and loan period.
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
            {money(price)} × {depositPercentage}% = {money(deposit)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-purple-400">
            2. Total Mortgage
          </h3>
          <p className="mt-2 text-neutral-300">
            Property Price − Deposit Amount
          </p>
          <p className="mt-1 text-white">
            {money(price)} − {money(deposit)} = {money(loan)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-purple-400">
            3. Monthly Interest
          </h3>
          <p className="mt-2 text-neutral-300">
            Mortgage Amount × Annual Interest Rate ÷ 100 ÷ 12
          </p>
          <p className="mt-1 text-white">
            {money(loan)} × {interest}% ÷ 100 ÷ 12 ={" "}
            {money(monthlyInterest)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-purple-400">
            4. Monthly Principal Repayment
          </h3>
          <p className="mt-2 text-neutral-300">
            Mortgage Amount ÷ (Loan Period × 12)
          </p>
          <p className="mt-1 text-white">
            {money(loan)} ÷ ({years} × 12) ={" "}
            {money(monthlyPrincipal)}
          </p>
        </div>

        <div className="border-t border-white/10 pt-5">
          <h3 className="font-semibold text-purple-400">
            5. Estimated Monthly Payment
          </h3>
          <p className="mt-2 text-neutral-300">
            Monthly Interest + Monthly Principal Repayment
          </p>
          <p className="mt-1 font-semibold text-white">
            {money(monthlyInterest)} + {money(monthlyPrincipal)} ={" "}
            {money(monthlyPayment)}
          </p>
        </div>
      </div>
    </div>
  );
}