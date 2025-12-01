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
   CHS TABLE (your data) — weights are PER 6 m piece (kg)
   We compute kg/m as (kg_per_6m / 6).
============================================================================ */
type SizeKey =
  | "OD 25 (20 NB)"
  | "OD 32 (25NB)"
  | "OD 42 (32NB)"
  | "OD 48 (40NB)"
  | "OD 60 (50NB)"
  | "OD 76 (65NB)"
  | "OD 90 (80NB)"
  | "OD 114 (100NB)"
  | "OD 140 (125NB)"
  | "OD 165 (150NB)";

type ThicknessEntry = { t: number; kgPer6m: number };

const CHS_TABLE: Record<SizeKey, ThicknessEntry[]> = {
  "OD 25 (20 NB)": [
    { t: 1.6, kgPer6m: 6.5 },
    { t: 2.0, kgPer6m: 7 },
  ],
  "OD 32 (25NB)": [
    { t: 1.2, kgPer6m: 5.6 },
    { t: 1.6, kgPer6m: 7.5 },
    { t: 2.0, kgPer6m: 9 },
    { t: 2.6, kgPer6m: 12 },
    { t: 3.0, kgPer6m: 14 },
  ],
  "OD 42 (32NB)": [
    { t: 1.2, kgPer6m: 7 },
    { t: 1.6, kgPer6m: 9 },
    { t: 2.0, kgPer6m: 12 },
  ],
  "OD 48 (40NB)": [
    { t: 1.2, kgPer6m: 8.5 },
    { t: 1.6, kgPer6m: 11 },
    { t: 2.0, kgPer6m: 14 },
    { t: 2.5, kgPer6m: 17 },
  ],
  "OD 60 (50NB)": [
    { t: 1.2, kgPer6m: 11 },
    { t: 1.6, kgPer6m: 14.5 },
    { t: 2.0, kgPer6m: 17 },
    { t: 3.0, kgPer6m: 25 },
  ],
  "OD 76 (65NB)": [
    { t: 1.6, kgPer6m: 18 },
    { t: 2.0, kgPer6m: 22 },
    { t: 2.5, kgPer6m: 28 },
    { t: 3.0, kgPer6m: 33 },
  ],
  "OD 90 (80NB)": [
    { t: 2.0, kgPer6m: 25 },
    { t: 2.5, kgPer6m: 33 },
    { t: 2.9, kgPer6m: 37 },
    { t: 3.2, kgPer6m: 43 },
    { t: 3.5, kgPer6m: 46 },
    { t: 4.0, kgPer6m: 52 },
  ],
  "OD 114 (100NB)": [
    { t: 1.6, kgPer6m: 27 },
    { t: 2.0, kgPer6m: 33 },
    { t: 2.5, kgPer6m: 43 },
    { t: 3.0, kgPer6m: 50 },
    { t: 3.5, kgPer6m: 60 },
    { t: 4.0, kgPer6m: 66 },
  ],
  "OD 140 (125NB)": [
    { t: 2.0, kgPer6m: 43 },
    { t: 2.5, kgPer6m: 52 },
    { t: 3.0, kgPer6m: 62 },
    { t: 3.5, kgPer6m: 74 },
    { t: 4.0, kgPer6m: 82 },
    { t: 5.0, kgPer6m: 102 },
  ],
  "OD 165 (150NB)": [
    { t: 2.0, kgPer6m: 49 },
    { t: 2.5, kgPer6m: 61 },
    { t: 3.0, kgPer6m: 73 },
    { t: 3.5, kgPer6m: 87 },
    { t: 4.0, kgPer6m: 96 },
    { t: 5.0, kgPer6m: 120 },
  ],
};

const SIZE_KEYS = Object.keys(CHS_TABLE) as SizeKey[];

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

/* ============================================================================
   COMPONENT
============================================================================ */
export default function HollowCircularSectionCalculator() {
  const [size, setSize] = React.useState<SizeKey>(SIZE_KEYS[0]);
  const [thickness, setThickness] = React.useState<number>(
    CHS_TABLE[SIZE_KEYS[0]][0].t,
  );
  const [L, setL] = React.useState<number | "">(1);

  const { addItem } = useCalculatorList(); // 👈 from context

  // Ensure thickness valid for chosen size
  React.useEffect(() => {
    const allowed = CHS_TABLE[size].map((e) => e.t);
    if (!allowed.includes(thickness)) {
      setThickness(allowed[0]);
    }
  }, [size, thickness]);

  const lengthM = toNumber(L, 1);
  const sel = CHS_TABLE[size].find((e) => e.t === thickness)!;
  const perPieceKg = sel.kgPer6m;
  const weightPerMeter = perPieceKg / 6;
  const totalWeight = weightPerMeter * lengthM;

  // Select options
  const sizeOptions: SelectOption[] = SIZE_KEYS.map((sk) => ({
    label: sk, // e.g., "OD 90 (80NB)"
    value: sk,
  }));

  const thicknessOptions: SelectOption[] = CHS_TABLE[size].map((e) => ({
    label: e.t, // show plain number (e.g., 2.5)
    value: e.t,
  }));

  const handleAddToList = () => {
    const subtitle = `${size}, t=${thickness} mm, L=${lengthM} m`;

    addItem({
      calcType: "hollow-circle",
      title: "Hollow Section - Circular",
      subtitle,
      // treat as one computed piece of length L
      quantity: 1,
      singleWeightKg: weightPerMeter, // kg/m
      totalWeightKg: totalWeight, // kg
      payload: {
        size,
        thickness,
        lengthM,
        perPieceKg,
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
    <div className="HollowCircularSectionCalculator flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 md:gap-6 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Choose your size and thickness <br /> (only valid pairings are shown).
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Size (OD + NB) */}
            <div className="flex-1 xl:min-w-[240px]">
              <SelectField
                label="Outer Diameter (mm)"
                value={size}
                onValueChange={(v) => setSize(v as SizeKey)}
                options={sizeOptions}
              />
            </div>

            {/* Thickness scoped by size */}
            <div className="flex-1 xl:min-w-[200px]">
              <SelectField
                label="Thickness (mm)"
                value={thickness}
                onValueChange={(v) => setThickness(Number(v))}
                options={thicknessOptions}
              />
            </div>
          </div>

          {/* Length (for total weight) */}
          <div className="flex-1 min-w-[200px]">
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
          <strong>Note:</strong> Weights are from your table (kg per 6 m).
          Calculations scale linearly for length.
        </p>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter (from table)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(weightPerMeter)} kg/m
            </h3>
            <div className="text-xs text-gray-500 mt-1">
              {formatKg(perPieceKg)} kg / 6 m piece
            </div>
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

      {/* Preview Image */}
      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.HOLLOW_STRUCTURAL_SECTION_CIRCULAR}
            alt="Hollow structural sections - circular"
          />
          <p className="mt-6 text-center font-medium">
            Hollow structural sections - circular
          </p>
        </div>
      </div>
    </div>
  );
}
