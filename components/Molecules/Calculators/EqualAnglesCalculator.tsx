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
   EQUAL ANGLES — LOOKUP (kg per meter)
   Thickness columns: 3,4,5,6,8,10,12,16,18,20,25 (mm)
   Only listed pairs are valid & will be shown.
============================================================================ */
type ThicknessMM = 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 18 | 20 | 25;
const THICKNESSES: ThicknessMM[] = [3, 4, 5, 6, 8, 10, 12, 16, 18, 20, 25];

type DimKey =
  | "20×20"
  | "25×25"
  | "32×32"
  | "35×35"
  | "40×40"
  | "45×45"
  | "50×50"
  | "55×55"
  | "60×60"
  | "65×65"
  | "75×75"
  | "80×80"
  | "90×90"
  | "100×100"
  | "110×110"
  | "130×130"
  | "150×150"
  | "200×200";

const DIMENSIONS: DimKey[] = [
  "20×20",
  "25×25",
  "32×32",
  "35×35",
  "40×40",
  "45×45",
  "50×50",
  "55×55",
  "60×60",
  "65×65",
  "75×75",
  "80×80",
  "90×90",
  "100×100",
  "110×110",
  "130×130",
  "150×150",
  "200×200",
];

type Row = Partial<Record<ThicknessMM, number>>;

/** Followed exactly from your table */
const EQUAL_ANGLE_TABLE: Record<DimKey, Row> = {
  "20×20": { 3: 0.9, 4: 1.1 },
  "25×25": { 3: 1.1, 4: 1.4, 5: 1.8, 6: 2.2 },
  "32×32": { 3: 1.4, 4: 1.8, 5: 2.2, 6: 2.8 },
  "35×35": {}, // no values provided
  "40×40": { 3: 1.8, 4: 2.4, 5: 3.0, 6: 3.5 },
  "45×45": { 3: 2.1, 4: 2.7, 5: 3.4, 6: 4.0 },
  "50×50": { 3: 2.3, 4: 3.0, 5: 3.8, 6: 4.5 },

  "55×55": { 8: 4.1, 10: 4.9, 12: 6.4, 16: 7.0 },
  "60×60": { 8: 4.5, 10: 5.4, 12: 7.0, 16: 8.6 },
  "65×65": { 8: 4.9, 10: 5.8, 12: 7.7, 16: 9.4 },
  "75×75": { 8: 5.7, 10: 6.8, 12: 8.9, 16: 11.0 },

  "80×80": { 8: 7.3, 10: 9.6, 12: 11.8, 16: 14.0 },
  "90×90": { 8: 8.2, 10: 10.8, 12: 13.4, 16: 15.8 },
  "100×100": { 8: 9.2, 10: 12.1, 12: 14.9, 16: 17.7 },

  "110×110": { 12: 13.4, 16: 16.5, 18: 19.6, 20: 24.2 },
  "130×130": { 12: 15.9, 16: 19.7, 18: 23.4, 20: 28.9 },
  "150×150": { 10: 22.8, 12: 27.2, 16: 35.9, 18: 39.9, 20: 44.1 },
  // 200×200 line in source had "… 3.6 48.5 54 60 73.6".
  // To avoid guessing the 10 mm value, we include clearly aligned columns only:
  "200×200": { 12: 48.5, 16: 54.0, 18: 60.0, 25: 73.6 },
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

/* ============================================================================
   COMPONENT
============================================================================ */
export default function EqualAnglesCalculator() {
  const [dimension, setDimension] = React.useState<DimKey>("20×20");
  const [thickness, setThickness] = React.useState<number | "">("");
  const [lengthMm, setLengthMm] = React.useState<number | "">(1000); // mm
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  // Allowed thicknesses for this dimension
  const allowedThicknesses = React.useMemo<ThicknessMM[]>(
    () =>
      THICKNESSES.filter(
        (t) => typeof EQUAL_ANGLE_TABLE[dimension][t] === "number",
      ),
    [dimension],
  );

  // Ensure thickness stays valid for chosen dimension
  React.useEffect(() => {
    if (!allowedThicknesses.length) {
      setThickness("");
      return;
    }
    if (
      thickness === "" ||
      !allowedThicknesses.includes(thickness as ThicknessMM)
    ) {
      setThickness(allowedThicknesses[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dimension]);

  // Computations
  const perMeter =
    thickness === ""
      ? NaN
      : (EQUAL_ANGLE_TABLE[dimension][thickness as ThicknessMM] as number);
  const Lm = toNumber(lengthMm, 1000) / 1000; // mm → m
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));
  const totalPerPiece = Number.isFinite(perMeter) ? perMeter * Lm : NaN;
  const totalAll = Number.isFinite(totalPerPiece) ? totalPerPiece * Q : NaN;

  // Options
  const dimensionOptions: SelectOption[] = DIMENSIONS.map((d) => ({
    label: d.replace("×", " × "),
    value: d,
  }));
  const thicknessOptions: SelectOption[] = allowedThicknesses.map((t) => ({
    label: `${t} mm`,
    value: t,
  }));
  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  // Add to cart hook
  const handleAddToCart = () => {
    const payload = {
      product: "Equal Angle",
      dimension,
      thickness_mm: thickness === "" ? null : Number(thickness),
      length_mm: toNumber(lengthMm, 1000),
      quantity: Q,
      paint,
      weight_per_meter_kg: perMeter,
      total_weight_per_piece_kg: totalPerPiece,
      total_weight_all_kg: totalAll,
    };
    console.log("ADD_TO_CART", payload);
    // wire to cart/store here
  };

  return (
    <div className="EqualAnglesCalculator">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Equal Angles"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">EQUAL ANGLES</p>

        <CalculatorInputWrapper>
          {/* Dimension */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Dimension (mm × mm)"
              value={dimension}
              onValueChange={(v) => setDimension(v as DimKey)}
              options={dimensionOptions}
            />
          </div>

          {/* Thickness (scoped by dimension) */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Thickness (mm)"
              value={thickness === "" ? "" : Number(thickness)}
              onValueChange={(v) => setThickness(Number(v))}
              options={thicknessOptions}
              placeholder={
                allowedThicknesses.length ? "Select thickness" : "Not available"
              }
              disabled={!allowedThicknesses.length}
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

          {/* Length (mm) */}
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
          <CalculatorCard title="Weight per meter">
            <div className="text-2xl font-bold">{formatKg(perMeter)} kg/m</div>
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
          <strong>Note:</strong> Thickness options are filtered from your table
          for the chosen dimension. Update <code>EQUAL_ANGLE_TABLE</code> with
          any new cells and the UI updates automatically.
        </p>
      </div>
    </div>
  );
}
