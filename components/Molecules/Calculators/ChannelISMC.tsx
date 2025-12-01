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
   CHANNELS – ISMC TABLE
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
  const { addItem } = useCalculatorList(); // 👈 global calculator list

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

  const handleAddToList = () => {
    if (!Number.isFinite(perMeter) || !Number.isFinite(weightPerPiece)) {
      return;
    }

    const lengthValMm = toNumber(lengthMm, 6000);
    const subtitle = `${size}, ${variantLabel}, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "channel-ISMC",
      title: "Channel - ISMC",
      subtitle,
      quantity: Q,
      singleWeightKg: weightPerPiece,
      totalWeightKg: totalWeightAll,
      payload: {
        product: "Channel - ISMC",
        size,
        variant: variantLabel,
        kg_per_6m_piece: kgPer6m,
        weight_per_meter_kg: perMeter,
        length_mm: lengthValMm,
        length_m: Lm,
        quantity: Q,
        paint,
        total_weight_per_piece_kg: weightPerPiece,
        total_weight_all_kg: totalWeightAll,
      },
    });

    toast.success("Added to list", {
      description: "Your item has been added successfully.",
      duration: 2000,
    });
  };

  return (
    <div className="ChannelISMC flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Channels - ISMC
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Dimension */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Dimension (mm)"
                value={size}
                onValueChange={(v) => setSize(v as SizeKey)}
                options={sizeOptions}
              />
            </div>

            {/* KG / Thickness */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="KG or Thickness (mm)"
                value={variantLabel}
                onValueChange={(v) => setVariantLabel(v as string)}
                options={variantOptions}
              />
            </div>

            {/* ShotBlast Paint */}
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
          <div className="flex-1 min-w-[220px]">
            <NumberField
              label="Length"
              value={lengthMm}
              onValueChange={setLengthMm}
              placeholder="e.g. 6000"
              inputMode="decimal"
              rightSlot={<span>mm</span>}
            />
            <p className="text-xs text-gray-500">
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
              rightSlot={<span></span>}
            />
          </div>
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter (from table)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(perMeter)} kg/m
            </h3>
            <div className="text-xs text-gray-500 mt-1">
              {formatKg(kgPer6m)} kg / 6 m piece
            </div>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(weightPerPiece)} kg
            </h3>
          </CalculatorCard>

          <CalculatorCard title={`Total weight (× ${Q} pcs)`}>
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalWeightAll)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton onClick={handleAddToList} className="mt-5">
          Add To List
        </ThemeButton>

        <p className="text-xs text-gray-500 mt-4">
          <strong>Note:</strong> KG / Thickness options are scoped per size
          using your table. <code>kgPer6m</code> is treated as weight of a 6 m
          piece; calculations scale with length and quantity.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.CHANNELS_ISMC}
            alt="Calculate for: Channels-ISMC"
          />
          <p className="mt-6 text-center font-medium">Channels-ISMC</p>
        </div>
      </div>
    </div>
  );
};

export default ChannelISMC;
