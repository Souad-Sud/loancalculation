type MortgageAmountInputProps = {
  loan: number;
  onLoanChange: (value: number) => void;
};

export default function MortgageAmountInput({
  loan,
  onLoanChange,
}: MortgageAmountInputProps) {
  return (
    <>
      <label>Mortgage amount (SEK)</label>

      <input
        type="number"
        value={loan}
        onChange={(e) => onLoanChange(Number(e.target.value))}
        className="w-full mt-2 mb-6 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />
    </>
  );
}