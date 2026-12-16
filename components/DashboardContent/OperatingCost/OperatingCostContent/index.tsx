"use client";

import { useState } from "react";
import CalculatorShell from "@/components/CalculatorShell";
import OperatingCostInputs from "../OperatingCostInputs";
import OperatingCostResult from "../OperatingCostResult";
import OperatingCostFormula from "../OperatingCostFormula";

export default function OperatingCostContent() {
  const [electricity, setElectricity] = useState(1200);
  const [heating, setHeating] = useState(1500);
  const [water, setWater] = useState(500);
  const [insurance, setInsurance] = useState(400);
  const [other, setOther] = useState(500);

  const total = electricity + heating + water + insurance + other;

  return (
    <CalculatorShell
      title="Operating Costs"
      description="Calculate your home's ongoing running costs."
    >
      <OperatingCostInputs
        electricity={electricity}
        heating={heating}
        water={water}
        insurance={insurance}
        other={other}
        onElectricityChange={setElectricity}
        onHeatingChange={setHeating}
        onWaterChange={setWater}
        onInsuranceChange={setInsurance}
        onOtherChange={setOther}
      />

      <OperatingCostResult total={total} />

      <OperatingCostFormula
        electricity={electricity}
        heating={heating}
        water={water}
        insurance={insurance}
        other={other}
      />
    </CalculatorShell>
  );
}
