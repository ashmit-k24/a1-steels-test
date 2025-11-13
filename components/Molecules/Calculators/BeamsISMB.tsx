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
   BEAMS – ISMB TABLE
   Dimension -> list of (thickness mm, weight per 6 m piece in kg)
============================================================================ */
type SizeKey =
  | "75×40"
  | "100×50"
  | "125×75"
  | "150×75"
  | "200×100"
  | "250×125"
  | "300×140"
  | "350×140"
  | "400×140"
  | "450×140"
  | "500×180"
  | "600×210";

type BeamVariant = {
  thicknessMm: number;
  kgPer6m: number;
};

const ISMB_TABLE: Record<SizeKey, BeamVariant[]> = {
  "75×40": [{ thicknessMm: 5, kgPer6m: 43 }],
  "100×50": [{ thicknessMm: 6, kgPer6m: 54 }],
  "125×75": [{ thicknessMm: 6, kgPer6m: 82 }],
  "150×75": [{ thicknessMm: 6, kgPer6m: 93 }],
  "200×100": [{ thicknessMm: 6, kgPer6m: 150 }],
  "250×125": [{ thicknessMm: 7, kgPer6m: 225 }],
  "300×140": [{ thicknessMm: 8, kgPer6m: 280 }],
  "350×140": [{ thicknessMm: 8, kgPer6m: 320 }],
  "400×140": [{ thicknessMm: 9, kgPer6m: 375 }],
  "450×140": [{ thicknessMm: 9, kgPer6m: 450 }],
  "500×180": [{ thicknessMm: 10, kgPer6m: 525 }],
  "600×210": [{ thicknessMm: 12, kgPer6m: 728 }],
};

const SIZE_KEYS = Object.keys(ISMB_TABLE) as SizeKey[];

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
const BeamsISMB: React.FC = () => {
  const [size, setSize] = React.useState<SizeKey>(SIZE_KEYS[0]);
  const [thicknessMm, setThicknessMm] = React.useState<number>(
    ISMB_TABLE[SIZE_KEYS[0]][0].thicknessMm,
  );
  const [lengthMm, setLengthMm] = React.useState<number | "">(6000); // default 6 m
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  const variants = ISMB_TABLE[size];

  // Ensure selected thickness is valid for current size
  React.useEffect(() => {
    const allowed = variants.map((v) => v.thicknessMm);
    if (!allowed.includes(thicknessMm)) {
      setThicknessMm(variants[0]?.thicknessMm ?? thicknessMm);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  const selectedVariant =
    variants.find((v) => v.thicknessMm === thicknessMm) ?? variants[0];

  const kgPer6m = selectedVariant?.kgPer6m ?? NaN;
  const perMeter = Number.isFinite(kgPer6m) ? kgPer6m / 6 : NaN; // kg/m

  const Lm = toNumber(lengthMm, 6000) / 1000; // mm -> m
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));

  const weightPerPiece = Number.isFinite(perMeter) ? perMeter * Lm : NaN;
  const totalWeightAll = Number.isFinite(weightPerPiece)
    ? weightPerPiece * Q
    : NaN;

  // Options
  const sizeOptions: SelectOption[] = SIZE_KEYS.map((s) => ({
    label: s.replace("×", " X "),
    value: s,
  }));

  const thicknessOptions: SelectOption[] = variants.map((v) => ({
    label: `${v.thicknessMm} mm`,
    value: v.thicknessMm,
  }));

  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToCart = () => {
    const payload = {
      product: "Beam - ISMB",
      size,
      thickness_mm: thicknessMm,
      kg_per_6m_piece: kgPer6m,
      weight_per_meter_kg: perMeter,
      length_mm: toNumber(lengthMm, 6000),
      quantity: Q,
      paint,
      total_weight_per_piece_kg: weightPerPiece,
      total_weight_all_kg: totalWeightAll,
    };
    console.log("ADD_TO_CART", payload);
    // hook into your cart store / API here
  };

  return (
    <div className="BeamsISMB">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Beams - ISMB"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">Beams - ISMB</p>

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

          {/* Thickness (mm) */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Thickness (mm)"
              value={thicknessMm}
              onValueChange={(v) => setThicknessMm(Number(v))}
              options={thicknessOptions}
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
          <CalculatorCard title="Weight per meter (from table)">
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
          <strong>Note:</strong> Thickness options are scoped by dimension based
          on your ISMB table.
          <code>WEIGHT / KG</code> is treated as the weight of a 6 m piece.
        </p>
      </div>
    </div>
  );
};

export default BeamsISMB;
