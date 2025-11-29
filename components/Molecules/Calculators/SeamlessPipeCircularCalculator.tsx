"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";
import { IMAGE_URLS } from "@/constants/images.constants";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";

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

  const { addItem } = useCalculatorList(); // 👈 from context

  const setField = (key: keyof Inputs) => (v: number | "") =>
    setInputs((s) => ({ ...s, [key]: v }));

  const D = toNumber(inputs.D);
  const t = toNumber(inputs.t);
  const L = toNumber(inputs.L, 1);

  const weightPerMeter = calcWeightPerMeterKg(D, t); // kg/m
  const totalWeight = weightPerMeter * L; // kg

  const handleAddToList = () => {
    const subtitle = `D=${D} mm, t=${t} mm, L=${L} m`;

    addItem({
      calcType: "pipe",
      title: "Seamless Pipe (Circular)",
      subtitle,
      // for pipes we treat it as 1 item of length L
      quantity: 1,
      singleWeightKg: weightPerMeter, // per meter
      totalWeightKg: totalWeight,
      payload: {
        D,
        t,
        L,
        weightPerMeter,
        totalWeight,
      },
    });
  };

  return (
    <div className="SeamlessPipeCircularCalculator flex bg-[#0079560F] py-[25px] px-[35px] gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-7/12">
        <CalculatorInputWrapper>
          <p className="text-[24px] font-medium mb-3">
            Input your values in the fields below:
          </p>
          <NumberField
            label="Diameter, D"
            value={inputs.D}
            onValueChange={setField("D")}
            placeholder="e.g. 8"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Thickness, T"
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
            <h3 className="text-[34px] font-bold text-[#007956]">
              {formatKg(weightPerMeter)} kg/m
            </h3>
          </CalculatorCard>
          <CalculatorCard title="Total weight">
            <h3 className="text-[34px] font-bold text-[#007956]">
              {formatKg(totalWeight)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton className="mt-5" onClick={handleAddToList}>
          Add To List
        </ThemeButton>
      </div>

      {/* Preview Image */}
      <div className="w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-[50px] pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.HOLLOW_STRUCTURAL_SECTION_CIRCULAR}
            alt="Seamless Steel Pipe - Circular"
          />
          <p className="mt-6 text-center font-medium">
            Seamless Pipe (Circular)
          </p>
        </div>
      </div>
    </div>
  );
}
