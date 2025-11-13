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
   CHANNELS – ISMC TABLE
   Dimension -> list of variants:
   - label: "25 KG" or "5 MM" (as shown to user)
   - kgPer6m: weight of a standard 6 m piece in kg (from your table)
============================================================================ */
type SizeKey =
  | "75×35"
  | "75×40"
  | "100×50"
  | "125×65"
  | "150×75"
  | "200×75"
  | "250×82"
  | "300×90"
  | "400×100";

type VariantEntry = {
  label: string; // e.g. "25 KG" or "5 MM"
  kgPer6m: number; // weight of 6 m piece
};

const ISMC_TABLE: Record<SizeKey, VariantEntry[]> = {
  "75×35": [{ label: "25 KG", kgPer6m: 25 }],
  "75×40": [
    { label: "30 KG", kgPer6m: 30 },
    { label: "36 KG", kgPer6m: 36 },
    { label: "43 KG", kgPer6m: 43 },
  ],
  "100×50": [
    { label: "5 MM", kgPer6m: 36 },
    { label: "6 MM", kgPer6m: 56 },
  ],
  "125×65": [{ label: "6 MM", kgPer6m: 82 }],
  "150×75": [{ label: "6 MM", kgPer6m: 100 }],
  "200×75": [{ label: "6.5 MM", kgPer6m: 135 }],
  "250×82": [{ label: "7.5 MM", kgPer6m: 185 }],
  "300×90": [{ label: "8 MM", kgPer6m: 220 }],
  "400×100": [{ label: "9 MM", kgPer6m: 300 }],
};

const SIZE_KEYS = Object.keys(ISMC_TABLE) as SizeKey[];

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
const ChannelISMC: React.FC = () => {
  const [size, setSize] = React.useState<SizeKey>(SIZE_KEYS[0]);
  const [variantLabel, setVariantLabel] = React.useState<string>(
    ISMC_TABLE[SIZE_KEYS[0]][0].label,
  );
  const [lengthMm, setLengthMm] = React.useState<number | "">(6000); // default 6 m
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  // Update variant if current one not valid for size
  React.useEffect(() => {
    const variants = ISMC_TABLE[size];
    if (!variants.find((v) => v.label === variantLabel)) {
      setVariantLabel(variants[0]?.label ?? "");
    }
  }, [size, variantLabel]);

  const variants = ISMC_TABLE[size];
  const selectedVariant =
    variants.find((v) => v.label === variantLabel) ?? variants[0];
  const kgPer6m = selectedVariant?.kgPer6m ?? NaN;

  // Convert
  const perMeter = Number.isFinite(kgPer6m) ? kgPer6m / 6 : NaN; // kg per meter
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

  const variantOptions: SelectOption[] = variants.map((v) => ({
    label: v.label,
    value: v.label,
  }));

  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToCart = () => {
    const payload = {
      product: "Channel - ISMC",
      size,
      variant: variantLabel,
      kg_per_6m_piece: kgPer6m,
      weight_per_meter_kg: perMeter,
      length_mm: toNumber(lengthMm, 6000),
      quantity: Q,
      paint,
      total_weight_per_piece_kg: weightPerPiece,
      total_weight_all_kg: totalWeightAll,
    };
    console.log("ADD_TO_CART", payload);
    // Integrate with your cart/store here
  };

  return (
    <div className="ChannelISMC">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Channels - ISMC"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">Channels - ISMC</p>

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

          {/* KG / Thickness */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="KG or Thickness (mm)"
              value={variantLabel}
              onValueChange={(v) => setVariantLabel(v as string)}
              options={variantOptions}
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
              Enter length in <b>mm</b>. Defaults to 6000 mm (6 m).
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
          <strong>Note:</strong> KG / Thickness options are scoped per size
          using your table.
          <code>WEIGHT / KG</code> is treated as weight of a 6 m piece;
          calculations scale with length and quantity.
        </p>
      </div>
    </div>
  );
};

export default ChannelISMC;
