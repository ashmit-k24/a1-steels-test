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
   WEIGHT TABLE (Square & Round) — kg per meter
   We'll use the Square ("Sq") column here.
============================================================================ */
type SizeMm =
  | 5
  | 6
  | 8
  | 10
  | 12
  | 14
  | 16
  | 18
  | 20
  | 22
  | 25
  | 26
  | 32
  | 36
  | 40
  | 45
  | 50
  | 56
  | 63
  | 80
  | 90
  | 100
  | 110
  | 125
  | 140
  | 160
  | 180
  | 200;

type WeightRow = { sq: number; rds: number };

const SQUARE_ROUND_WEIGHT_KG_PER_M: Record<SizeMm, WeightRow> = {
  5: { sq: 0.2, rds: 0.15 },
  6: { sq: 0.28, rds: 0.22 },
  8: { sq: 0.5, rds: 0.39 },
  10: { sq: 0.78, rds: 0.62 },
  12: { sq: 1.13, rds: 0.89 },
  14: { sq: 1.54, rds: 1.21 },
  16: { sq: 2.01, rds: 1.58 },
  18: { sq: 2.54, rds: 2.0 },
  20: { sq: 3.15, rds: 2.47 },
  22: { sq: 3.8, rds: 3.0 },
  25: { sq: 4.9, rds: 3.8 },
  26: { sq: 6.2, rds: 4.8 },
  32: { sq: 8.1, rds: 6.3 },
  36: { sq: 10.2, rds: 8.0 },
  40: { sq: 12.6, rds: 9.9 },
  45: { sq: 15.9, rds: 12.49 },
  50: { sq: 19.6, rds: 15.4 },
  56: { sq: 24.6, rds: 19.35 },
  63: { sq: 31.1, rds: 24.47 },
  80: { sq: 50.24, rds: 39.46 },
  90: { sq: 63.58, rds: 49.94 },
  100: { sq: 78.55, rds: 61.66 },
  110: { sq: 94.91, rds: 74.6 },
  125: { sq: 122.6, rds: 96.34 },
  140: { sq: 153.86, rds: 120.84 },
  160: { sq: 200.96, rds: 157.84 },
  180: { sq: 254.34, rds: 199.76 },
  200: { sq: 314.0, rds: 244.62 },
};

const DIAMETERS: SizeMm[] = [
  5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 26, 32, 36, 40, 45, 50, 56, 63, 80,
  90, 100, 110, 125, 140, 160, 180, 200,
];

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
export default function SquareSteelBars() {
  const [diameter, setDiameter] = React.useState<SizeMm>(DIAMETERS[0]);
  const [lengthMm, setLengthMm] = React.useState<number | "">(1000); // default 1000 mm = 1 m
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  const { addItem } = useCalculatorList(); // 👈 use global list

  const Lm = toNumber(lengthMm, 1000) / 1000; // convert mm → m
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));

  const perMeterSq = SQUARE_ROUND_WEIGHT_KG_PER_M[diameter].sq; // kg/m from table
  const totalPerPiece = perMeterSq * Lm;
  const totalAll = totalPerPiece * Q;

  const diameterOptions: SelectOption[] = DIAMETERS.map((d) => ({
    label: `${d} mm`,
    value: d,
  }));

  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToList = () => {
    const lengthValMm = toNumber(lengthMm, 1000);

    const subtitle = `${diameter} mm, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "square-steel-bars",
      title: "Square Steel Bar",
      subtitle,
      quantity: Q,
      singleWeightKg: totalPerPiece, // per piece for the given length
      totalWeightKg: totalAll,
      payload: {
        size_mm: diameter,
        length_mm: lengthValMm,
        length_m: Lm,
        quantity: Q,
        paint,
        weight_per_meter_kg: perMeterSq,
        total_weight_per_piece_kg: totalPerPiece,
        total_weight_all_kg: totalAll,
      },
    });

    toast.success("Added to list", {
      description: "Your item has been added successfully.",
      duration: 2000,
    });
  };

  return (
    <div className="SquareSteelBars flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Square Steel bars
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Size / "Diameter" (actually side) */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Size (mm)"
                value={diameter}
                onValueChange={(v) => setDiameter(Number(v) as SizeMm)}
                options={diameterOptions}
              />
            </div>

            {/* Paint */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="ShotBlast Paint"
                value={paint}
                onValueChange={(v) => setPaint(v as typeof paint)}
                options={paintOptions}
              />
            </div>
          </div>

          {/* Length in mm */}
          <div className="flex-1 xl:min-w-[220px]">
            <NumberField
              label="Length"
              value={lengthMm}
              onValueChange={setLengthMm}
              placeholder="e.g. 1000"
              inputMode="decimal"
              rightSlot={<span>mm</span>}
            />
            <p className="text-xs text-gray-500">
              Enter length in <b>mm</b>.
            </p>
          </div>

          {/* Quantity */}
          <div className="flex-1 min-w-[220px]">
            <NumberField
              label="Quantity"
              value={qty}
              onValueChange={setQty}
              inputMode="numeric"
              integerOnly
              min={1}
              rightSlot={<span></span>}
            />
          </div>
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter (Square)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(perMeterSq)} kg/m
            </h3>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalPerPiece)} kg
            </h3>
          </CalculatorCard>

          <CalculatorCard title={`Total weight (× ${Q} pcs)`}>
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalAll)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton onClick={handleAddToList} className="mt-5">
          Add To List
        </ThemeButton>

        <p className="text-xs text-gray-500 mt-4">
          <strong>Note:</strong> Square & Round share the same table. This
          calculator uses the <b>Square (Sq) kg/m</b> values. The Round
          calculator should read the <b>Rds</b> column.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.SQUARE_STEEL_BARS}
            alt="Square Steel Bars"
          />
          <p className="mt-6 text-center font-medium">Square Steel Bars</p>
        </div>
      </div>
    </div>
  );
}
