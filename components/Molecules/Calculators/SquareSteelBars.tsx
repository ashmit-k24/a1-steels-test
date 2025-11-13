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
   WEIGHT TABLE (Square & Round) — kg per meter
   We'll use the Square ("Sq") column here.
   You can export this constant to reuse in the Round calculator too.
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

  const handleAddToCart = () => {
    const payload = {
      product: "Square Steel Bar",
      diameter_mm: diameter,
      length_mm: toNumber(lengthMm, 1000),
      quantity: Q,
      paint,
      weight_per_meter_kg: perMeterSq,
      total_weight_per_piece_kg: totalPerPiece,
      total_weight_all_kg: totalAll,
    };
    console.log("ADD_TO_CART", payload);
    // integrate with your cart/store here
  };

  return (
    <div className="SquareSteelBars">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Square Steel Bars"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">Square Steel bars</p>

        <CalculatorInputWrapper>
          {/* Diameter */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Diameter (mm)"
              value={diameter}
              onValueChange={(v) => setDiameter(Number(v) as SizeMm)}
              options={diameterOptions}
            />
          </div>

          {/* Paint */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="ShotBlast Paint"
              value={paint}
              onValueChange={(v) => setPaint(v as typeof paint)}
              options={paintOptions}
            />
          </div>

          {/* Length in mm */}
          <div className="flex-1 min-w-[220px]">
            <NumberField
              label="Length"
              value={lengthMm}
              onValueChange={setLengthMm}
              placeholder="e.g. 1000"
              inputMode="decimal"
              rightSlot={<span>mm</span>}
            />
            <p className="text-xs text-gray-500 -mt-4 mb-1">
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
            />
          </div>
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter (Square)">
            <div className="text-2xl font-bold">
              {formatKg(perMeterSq)} kg/m
            </div>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <div className="text-2xl font-bold">
              {formatKg(totalPerPiece)} kg
            </div>
          </CalculatorCard>

          <CalculatorCard title={`Total weight (× ${Q} pcs)`}>
            <div className="text-2xl font-bold">{formatKg(totalAll)} kg</div>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={handleAddToCart}
            className="px-4 h-[40px] rounded-[8px] bg-[#472E77] text-white border border-[#472E77] hover:opacity-95 transition"
          >
            Add To Cart
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          <strong>Note:</strong> Square & Round share the same table. This
          calculator uses the
          <b> Square (Sq) kg/m</b> values. The Round calculator should read the{" "}
          <b>Rds</b> column.
        </p>
      </div>
    </div>
  );
}
