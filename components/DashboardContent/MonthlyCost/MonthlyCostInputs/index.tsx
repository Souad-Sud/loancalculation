type MonthlyCostInputsProps = {
  interest: number;
  amortization: number;
  fee: number;
  running: number;
  onInterestChange: (value: number) => void;
  onAmortizationChange: (value: number) => void;
  onFeeChange: (value: number) => void;
  onRunningChange: (value: number) => void;
};

export default function MonthlyCostInputs({
  interest,
  amortization,
  fee,
  running,
  onInterestChange,
  onAmortizationChange,
  onFeeChange,
  onRunningChange,
}: MonthlyCostInputsProps) {
  const inputs = [
    { label: "Interest", value: interest, setter: onInterestChange },
    { label: "Amortization", value: amortization, setter: onAmortizationChange },
    { label: "Monthly association fee", value: fee, setter: onFeeChange },
    { label: "Running costs", value: running, setter: onRunningChange },
  ];

  return (
    <>
      {inputs.map((item) => (
        <div key={item.label} className="mb-5">
          <label>{item.label} (SEK)</label>

          <input
            type="number"
            value={item.value}
            onChange={(e) => item.setter(Number(e.target.value))}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>
      ))}
    </>
  );
}