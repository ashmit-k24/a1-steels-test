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

  return (
    <div className="HollowSquareSectionCalculator">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Hollow Structural Section - Square"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">
          Input your values in the fields below:
        </p>

        <CalculatorInputWrapper>
          {/* Dimension */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Dimension (mm)"
              value={dimension}
              onValueChange={(v) => setDimension(v as DimKey)}
              options={dimensionOptions}
            />
          </div>

          {/* Thickness (scoped by dimension) */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Thickness (mm)"
              value={t}
              onValueChange={(v) => setT(Number(v))}
              options={thicknessOptions}
            />
          </div>

          {/* Length */}
          <div className="flex-1 min-w-[220px]">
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
