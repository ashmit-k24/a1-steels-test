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
   UNEQUAL ANGLES — LOOKUP (kg per meter)
   Thickness headers: 3, 4, 5, 6, 8, 10, 12, 16 (mm)
   Mapped horizontally exactly from your table.
============================================================================ */
type ThicknessMM = 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;
const THICKNESSES: ThicknessMM[] = [3, 4, 5, 6, 8, 10, 12, 16];

type DimKey =
  | "30×20"
  | "40×25"
  | "45×30"
  | "50×30"
  | "65×45"
  | "75×50"
  | "90×60"
  | "100×65"
  | "100×75"
  | "125×75"
  | "150×75"
  | "150×110"
  | "200×100";

const DIMENSIONS: DimKey[] = [
  "30×20",
  "40×25",
  "45×30",
  "50×30",
  "65×45",
  "75×50",
  "90×60",
  "100×65",
  "100×75",
  "125×75",
  "150×75",
  "150×110",
  "200×100",
];

type Row = Partial<Record<ThicknessMM, number>>;

/** ✅ Exact table mapping (row → thickness columns) */
const UNEQUAL_ANGLE_TABLE: Record<DimKey, Row> = {
  "30×20": { 3: 0.1, 4: 1.4, 5: 1.8 },
  "40×25": { 3: 0.5, 4: 1.9, 5: 2.4, 6: 2.8 },
  "45×30": { 3: 0.7, 4: 2.2, 5: 2.8, 6: 3.3 },
  "50×30": { 3: 0.8, 4: 2.4, 5: 3.0, 6: 3.5 },

  "65×45": { 6: 4.1, 8: 4.9, 10: 6.4 },
  "75×50": { 6: 4.7, 8: 5.6, 10: 7.4, 12: 9.0 },

  "90×60": { 8: 6.8, 10: 8.9, 12: 11.0, 16: 13.0 },
  "100×65": { 8: 7.5, 10: 9.9, 12: 12.2 },
  "100×75": { 8: 8.0, 10: 10.5, 12: 13.0, 16: 15.4 },
  "125×75": { 8: 9.2, 10: 12.1, 12: 14.9 },

  "150×75": { 10: 13.7, 12: 16.9, 16: 20.2 },
  // Row lists 16.2, 20.1, 24, 31.4 — we include only within the header (10,12,16)
  "150×110": { 10: 16.2, 12: 20.1, 16: 24.0 },
  "200×100": { 10: 22.8, 12: 27.2, 16: 33.6 },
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
export default function UnEqualAngles() {
  const [dimension, setDimension] = React.useState<DimKey>("30×20");
  const [thickness, setThickness] = React.useState<number | "">("");
  const [lengthMm, setLengthMm] = React.useState<number | "">(1000); // input in mm
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  // Allowed thicknesses for selected dimension
  const allowedThicknesses = React.useMemo<ThicknessMM[]>(
    () =>
      THICKNESSES.filter(
        (t) => typeof UNEQUAL_ANGLE_TABLE[dimension][t] === "number",
      ),
    [dimension],
  );

  // Keep thickness valid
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

  const perMeter =
    thickness === ""
      ? NaN
      : (UNEQUAL_ANGLE_TABLE[dimension][thickness as ThicknessMM] as number);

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

  // Add to cart (stub)
  const handleAddToCart = () => {
    const payload = {
      product: "Unequal Angle",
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
    // integrate with your cart/store here
  };

  return (
    <div className="UnEqualAngles">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Unequal Angles"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">UNEQUAL ANGLES</p>

        <CalculatorInputWrapper>
          {/* Dimension */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Dimension (A × B)"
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
          <strong>Note:</strong> Thickness options are filtered strictly by your
          table for the chosen dimension. Update{" "}
          <code>UNEQUAL_ANGLE_TABLE</code> to add/remove pairs and the UI
          updates automatically.
        </p>
      </div>
    </div>
  );
}
