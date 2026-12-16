
type OperatingCostInputsProps = {
  electricity: number;
  heating: number;
  water: number;
  insurance: number;
  other: number;
  onElectricityChange: (value: number) => void;
  onHeatingChange: (value: number) => void;
  onWaterChange: (value: number) => void;
  onInsuranceChange: (value: number) => void;
  onOtherChange: (value: number) => void;
};

export default function OperatingCostInputs({
  electricity,
  heating,
  water,
  insurance,
  other,
  onElectricityChange,
  onHeatingChange,
  onWaterChange,
  onInsuranceChange,
  onOtherChange,
}: OperatingCostInputsProps) {
  const fields = [
    { label: "Electricity", value: electricity, setter: onElectricityChange },
    { label: "Heating", value: heating, setter: onHeatingChange },
    { label: "Water and sewage", value: water, setter: onWaterChange },
    { label: "Insurance", value: insurance, setter: onInsuranceChange },
    { label: "Other", value: other, setter: onOtherChange },
  ];

  return (
    <>
      {fields.map((field) => (
        <div key={field.label} className="mb-5">
          <label>{field.label} (SEK/month)</label>

          <input
            type="number"
            min="0"
            value={field.value}
            onChange={(e) => field.setter(Number(e.target.value))}
            className="w-full mt-2 bg-[#08070D] border border-white/10 rounded-xl p-4"
          />
        </div>
      ))}
    </>
  );
}
