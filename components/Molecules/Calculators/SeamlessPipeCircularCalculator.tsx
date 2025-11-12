"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";

type Inputs = {
  D: number | ""; // outer diameter (mm)
  t: number | ""; // thickness (mm)
  L: number | ""; // length (m)
};

function toNumber(v: number | "", fallback = 0) {
  return typeof v === "number" && !Number.isNaN(v) ? v : fallback;
}

// Formula for circular hollow section:
// Area(mm²) = (π/4) * (Do² - Di²), where Di = max(Do - 2t, 0)
// Weight per meter (kg/m) = Area(mm²) * 0.00785
function calcWeightPerMeterKg(Do_mm: number, t_mm: number) {
  const Di_mm = Math.max(Do_mm - 2 * t_mm, 0);
  const area_mm2 = (Math.PI / 4) * (Do_mm * Do_mm - Di_mm * Di_mm);
  return area_mm2 * 0.00785; // kg/m
}

function formatKg(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n);
}

export default function SeamlessPipeCircularCalculator() {
  const [inputs, setInputs] = React.useState<Inputs>({
    D: 8,
    t: 1.5,
    L: 1,
  });

  const setField = (key: keyof Inputs) => (v: number | "") =>
    setInputs((s) => ({ ...s, [key]: v }));

  const D = toNumber(inputs.D);
  const t = toNumber(inputs.t);
  const L = toNumber(inputs.L, 1);

  const weightPerMeter = calcWeightPerMeterKg(D, t); // kg/m
  const totalWeight = weightPerMeter * L; // kg

  return (
    <div className="SeamlessPipeCircularCalculator">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Seamless Steel Pipe - Circular"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <CalculatorInputWrapper>
          <NumberField
            label="Diameter, D"
            value={inputs.D}
            onValueChange={setField("D")}
            placeholder="e.g. 8"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Thickness, t"
            value={inputs.t}
            onValueChange={setField("t")}
            placeholder="e.g. 1.5"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Length, L"
            value={inputs.L}
            onValueChange={setField("L")}
            placeholder="e.g. 1"
            inputMode="decimal"
            rightSlot={<span>m</span>}
          />
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter">
            <div className="text-2xl font-bold">
              {formatKg(weightPerMeter)} kg/m
            </div>
          </CalculatorCard>
          <CalculatorCard title="Total weight">
            <div className="text-2xl font-bold">{formatKg(totalWeight)} kg</div>
          </CalculatorCard>
        </CalculatorCardWrapper>
      </div>
    </div>
  );
}
