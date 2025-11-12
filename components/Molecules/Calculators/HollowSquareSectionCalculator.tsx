"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";

/* ============================================================================
   CONFIG: Dimensions & Allowed Thicknesses (edit to match your table)
============================================================================ */
const DIMENSIONS_MM = [
  20, 25, 32, 40, 50, 60, 72, 80, 91, 100, 125, 150,
] as const;

const THICKNESS_BY_DIMENSION: Record<(typeof DIMENSIONS_MM)[number], number[]> =
  {
    20: [1, 1.2, 1.6, 2],
    25: [1, 1.2, 1.6, 2],
    32: [1, 1.2, 1.6, 2, 2.5],
    40: [1.2, 1.6, 2, 2.5, 2.9, 3],
    50: [1.6, 2, 2.5, 2.9, 3.2, 3.5],
    60: [1.6, 2, 2.5, 2.9, 3.2, 3.5, 4],
    72: [2, 2.5, 2.9, 3.2, 3.5, 4],
    80: [2, 2.5, 2.9, 3.2, 3.5, 4, 4.5],
    91: [2.5, 2.9, 3.2, 3.5, 4, 4.5, 5],
    100: [2.5, 2.9, 3.2, 3.5, 4, 4.5, 5, 6],
    125: [3.2, 3.5, 4, 4.5, 5, 6],
    150: [3.5, 4, 4.5, 5, 6],
  };

/* ============================================================================
   UTILS
============================================================================ */
function kgPerMeterForHollowSquare(A_mm: number, t_mm: number, density = 7850) {
  const inner = Math.max(A_mm - 2 * t_mm, 0);
  const area_mm2 = Math.max(A_mm * A_mm - inner * inner, 0);
  // kg/m = area(mm²) * density(kg/m³) * 1e-6
  return area_mm2 * (density * 1e-6);
}

function formatKg(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n);
}

function toNumber(v: number | "", fallback = 0) {
  return typeof v === "number" && !Number.isNaN(v) ? v : fallback;
}

/* ============================================================================
   COMPONENT
============================================================================ */
export default function HollowSquareSectionCalculator() {
  // defaults to the first dimension and its first allowed thickness
  const [A, setA] = React.useState<(typeof DIMENSIONS_MM)[number]>(
    DIMENSIONS_MM[0],
  );
  const [t, setT] = React.useState<number>(
    THICKNESS_BY_DIMENSION[DIMENSIONS_MM[0]][0],
  );
  const [L, setL] = React.useState<number | "">(1);

  // Ensure thickness is always valid for the chosen dimension
  React.useEffect(() => {
    const allowed = THICKNESS_BY_DIMENSION[A];
    if (!allowed.includes(t)) {
      setT(allowed[0]);
    }
  }, [A, t]);

  const lengthM = toNumber(L, 1);
  const weightPerMeter = kgPerMeterForHollowSquare(A, t, 7850);
  const totalWeight = weightPerMeter * lengthM;

  const allowedThicknesses = THICKNESS_BY_DIMENSION[A];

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
          {/* Dimension (Side A) */}
          <div className="flex-1 min-w-[220px]">
            <label className="block text-sm text-[#6C6C6C] mb-1">
              Dimension (mm)
            </label>
            <select
              className="w-full border rounded-[6px] h-[40px] px-3 bg-white"
              value={A}
              onChange={(e) =>
                setA(Number(e.target.value) as (typeof DIMENSIONS_MM)[number])
              }
            >
              {DIMENSIONS_MM.map((dim) => (
                <option key={dim} value={dim}>
                  {dim} × {dim}
                </option>
              ))}
            </select>
          </div>

          {/* Thickness (filtered by Dimension) */}
          <div className="flex-1 min-w-[220px]">
            <label className="block text-sm text-[#6C6C6C] mb-1">
              Thickness (mm)
            </label>
            <select
              className="w-full border rounded-[6px] h-[40px] px-3 bg-white"
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
            >
              {allowedThicknesses.map((th) => (
                <option key={th} value={th}>
                  {th}
                </option>
              ))}
            </select>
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
          <strong>Note:</strong> Thickness options are filtered based on the
          selected size (update the mapping in code to match your exact table).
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
