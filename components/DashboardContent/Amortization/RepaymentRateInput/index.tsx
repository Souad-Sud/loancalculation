type RepaymentRateInputProps = {
  rate: number;
  onRateChange: (value: number) => void;
};

export default function RepaymentRateInput({
  rate,
  onRateChange,
}: RepaymentRateInputProps) {
  return (
    <>
      <label>Annual repayment rate (%)</label>
      <input
        type="number"
        value={rate}
        onChange={(e) => onRateChange(Number(e.target.value))}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />
    </>
  );
}