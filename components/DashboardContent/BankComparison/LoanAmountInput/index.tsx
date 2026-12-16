type LoanAmountInputProps = {
  loan: number;
  onLoanChange: (value: number) => void;
};

export default function LoanAmountInput({
  loan,
  onLoanChange,
}: LoanAmountInputProps) {
  return (
    <>
      <label>Bank comparison amount (SEK)</label>

      <input
        type="number"
        value={loan}
        onChange={(e) => onLoanChange(Number(e.target.value))}
        className="w-full mt-2 mb-8 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />
    </>
  );
}