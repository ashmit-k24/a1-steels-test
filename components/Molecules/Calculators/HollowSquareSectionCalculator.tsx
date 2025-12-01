"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";
import SelectField, {
  SelectOption,
} from "@/components/Atoms/Calculator/SelectField";
import { IMAGE_URLS } from "@/constants/images.constants";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { toast } from "sonner";

/* ============================================================================
   DIMENSIONS & THEIR ALLOWED THICKNESSES (from your table)
============================================================================ */
const DIMENSIONS = [
  "20×20",
  "25×25",
  "32×32",
  "40×40",
  "50×50",
  "60×60",
  "72×72",
  "80×80",
  "91×91",
  "100×100",
  "125×125",
  "150×150",
] as const;
type DimKey = (typeof DIMENSIONS)[number];

const ALLOWED_THICKNESS: Record<DimKey, number[]> = {
  "20×20": [1, 1.2, 1.6, 2],
  "25×25": [1, 1.2, 1.6, 2, 2.5, 2.9],
  "32×32": [1.2, 1.6, 2],
  "40×40": [1.2, 1.6, 2, 2.5, 2.9, 3.2],
  "50×50": [1.2, 1.6, 2, 2.5, 2.9],
  "60×60": [1.6, 2, 2.5, 2.9, 3.2, 3.5, 4],
  "72×72": [1.6, 2, 2.5, 3, 4, 5],
  "80×80": [1.6, 2, 2.5, 2.9, 3, 4, 5],
  "91×91": [2.9, 4],
  "100×100": [2, 2.5, 2.9, 4, 5, 6],
  "125×125": [2.5, 3, 3.5, 4, 4.5, 5],
  "150×150": [2, 2.5, 2.9, 4, 4.5, 5, 6],
};

/* ============================================================================
   UTILS
============================================================================ */
function toNumber(v: number | "", fallback = 0) {
  return typeof v === "number" && !Number.isNaN(v) ? v : fallback;
}
function formatKg(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n);
}

// kg/m for hollow square (A×A, thickness t), density default = 7850 kg/m³
function kgPerMeter_SHS(A_mm: number, t_mm: number, density = 7850) {
  const inner = Math.max(A_mm - 2 * t_mm, 0);
  const area_mm2 = Math.max(A_mm * A_mm - inner * inner, 0);
  return area_mm2 * (density * 1e-6); // mm² → m²
}

// parse "40×40" → 40
function sideFromDim(dim: DimKey) {
  return Number(dim.split("×")[0]);
}

/* ============================================================================
   COMPONENT
============================================================================ */
export default function HollowSquareSectionCalculator() {
  const [dimension, setDimension] = React.useState<DimKey>("20×20");
  const [t, setT] = React.useState<number>(ALLOWED_THICKNESS["20×20"][0]);
  const [L, setL] = React.useState<number | "">(1);

  const { addItem } = useCalculatorList(); // 👈 hook from context

  // keep thickness valid for the selected dimension
  React.useEffect(() => {
    const allowed = ALLOWED_THICKNESS[dimension];
    if (!allowed.includes(t)) setT(allowed[0]);
  }, [dimension, t]);

  const A = sideFromDim(dimension);
  const lengthM = toNumber(L, 1);

  const weightPerMeter = kgPerMeter_SHS(A, t, 7850);
  const totalWeight = weightPerMeter * lengthM;

  const allowedThicknesses = ALLOWED_THICKNESS[dimension];

  // Select options
  const dimensionOptions: SelectOption[] = DIMENSIONS.map((d) => ({
    label: d.replace("×", " × "), // just spacing polish
    value: d,
  }));

  const thicknessOptions: SelectOption[] = allowedThicknesses.map((th) => ({
    label: th,
    value: th,
  }));

  const handleAddToList = () => {
    const subtitle = `${dimension} mm, t=${t} mm, L=${lengthM} m`;

    addItem({
      calcType: "hollow-square",
      title: "Hollow Section - Square",
      subtitle,
      quantity: 1,
      singleWeightKg: weightPerMeter,
      totalWeightKg: totalWeight,
      payload: {
        dimension,
        side: A,
        thickness: t,
        lengthM,
        weightPerMeter,
        totalWeight,
      },
    });

    toast.success("Added to list", {
      description: "Your item has been added successfully.",
      duration: 2000,
    });
  };

  return (
    <div className="HollowSquareSectionCalculator flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Input your values in the fields below:
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Dimension */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Dimension (mm)"
                value={dimension}
                onValueChange={(v) => setDimension(v as DimKey)}
                options={dimensionOptions}
              />
            </div>

            {/* Thickness (scoped by dimension) */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Thickness (mm)"
                value={t}
                onValueChange={(v) => setT(Number(v))}
                options={thicknessOptions}
              />
            </div>
          </div>

          {/* Length */}
          <div className="flex-1 xl:min-w-[220px]">
            <NumberField
              label="Length, L"
              value={L}
              onValueChange={setL}
              placeholder="e.g. 1"
              inputMode="decimal"
              rightSlot={<span>m</span>}
            />
          </div>
        </CalculatorInputWrapper>

        <p className="text-xs text-gray-500 mt-3">
          <strong>Note:</strong> Thickness options change based on the selected
          size (from your table).
        </p>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(weightPerMeter)} kg/m
            </h3>
          </CalculatorCard>
          <CalculatorCard title="Total weight">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalWeight)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton className="mt-5" onClick={handleAddToList}>
          Add To List
        </ThemeButton>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.HOLLOW_STRUCTURAL_SECTION_SQUARE}
            alt="Hollow structural sections - square"
          />
          <p className="mt-6 text-center font-medium">
            Hollow structural sections - square
          </p>
        </div>
      </div>
    </div>
  );
}
