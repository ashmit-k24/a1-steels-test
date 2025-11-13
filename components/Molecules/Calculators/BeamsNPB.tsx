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
   BEAMS – NPB TABLE
   Dimension -> WEIGHT / KG (for a standard 6 m length)
============================================================================ */
type SizeKey =
  | "100×50"
  | "200×100"
  | "250×125"
  | "300×150"
  | "400×180"
  | "450×190"
  | "500×200"
  | "600×220";

const NPB_TABLE: Record<SizeKey, number> = {
  "100×50": 56,
  "200×100": 150,
  "250×125": 180,
  "300×150": 260,
  "400×180": 402,
  "450×190": 470,
  "500×200": 546,
  "600×220": 738,
};

const SIZE_KEYS = Object.keys(NPB_TABLE) as SizeKey[];

/* ============================================================================
   UTILS
============================================================================ */
function toNumber(v: number | "", fallback = 0) {
  return typeof v === "number" && !Number.isNaN(v) ? v : fallback;
}
function formatKg(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

/* ============================================================================
   COMPONENT
============================================================================ */
const BeamsNPB: React.FC = () => {
  const [size, setSize] = React.useState<SizeKey>(SIZE_KEYS[0]);
  const [lengthMm, setLengthMm] = React.useState<number | "">(6000); // default 6 m
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  const kgPer6m = NPB_TABLE[size]; // from table
  const perMeter = Number.isFinite(kgPer6m) ? kgPer6m / 6 : NaN; // kg/m

  const Lm = toNumber(lengthMm, 6000) / 1000; // mm → m
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));

  const weightPerPiece = Number.isFinite(perMeter) ? perMeter * Lm : NaN;
  const totalWeightAll = Number.isFinite(weightPerPiece)
    ? weightPerPiece * Q
    : NaN;

  // options
  const sizeOptions: SelectOption[] = SIZE_KEYS.map((s) => ({
    label: s.replace("×", " X "),
    value: s,
  }));

  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToCart = () => {
    const payload = {
      product: "Beam - NPB",
      size,
      kg_per_6m_piece: kgPer6m,
      weight_per_meter_kg: perMeter,
      length_mm: toNumber(lengthMm, 6000),
      quantity: Q,
      paint,
      total_weight_per_piece_kg: weightPerPiece,
      total_weight_all_kg: totalWeightAll,
    };
    console.log("ADD_TO_CART", payload);
    // hook into your cart/store here
  };

  return (
    <div className="BeamsNPB">
      <PreviewImage src="/assets/img/preview-a1steels.webp" alt="Beams - NPB" />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">Beams - NPB</p>

        <CalculatorInputWrapper>
          {/* Dimension */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Dimension (mm)"
              value={size}
              onValueChange={(v) => setSize(v as SizeKey)}
              options={sizeOptions}
            />
          </div>

          {/* KG (from table, read-only per size) */}
          <div className="flex-1 min-w-[220px]">
            <NumberField
              label="KG (per 6 m)"
              value={kgPer6m}
              onValueChange={() => {}}
              disabled
              inputMode="decimal"
              rightSlot={<span>kg</span>}
            />
          </div>

          {/* ShotBlast Paint */}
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
              placeholder="e.g. 6000"
              inputMode="decimal"
              rightSlot={<span>mm</span>}
            />
            <p className="text-xs text-gray-500 -mt-4 mb-1">
              Enter length in <b>mm</b>. Default 6000 mm (6 m).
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
            <div className="text-xs text-gray-500 mt-1">
              {formatKg(kgPer6m)} kg / 6 m piece
            </div>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <div className="text-2xl font-bold">
              {formatKg(weightPerPiece)} kg
            </div>
          </CalculatorCard>

          <CalculatorCard title={`Total weight (× ${Q} pcs)`}>
            <div className="text-2xl font-bold">
              {formatKg(totalWeightAll)} kg
            </div>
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
          <strong>Note:</strong> KG values are taken directly from your NPB
          table and treated as the weight of a 6 m length. Calculations scale
          linearly with length and quantity.
        </p>
      </div>
    </div>
  );
};

export default BeamsNPB;
