type InterestRateInputProps = {
  rate: number;
  onRateChange: (value: number) => void;
};

export default function InterestRateInput({
  rate,
  onRateChange,
}: InterestRateInputProps) {
  return (
    <>
      <label>Interest rate (%)</label>

      <input
        type="number"
        step="0.1"
        value={rate}
        onChange={(e) => onRateChange(Number(e.target.value))}
        className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
      />
    </>
  );
}