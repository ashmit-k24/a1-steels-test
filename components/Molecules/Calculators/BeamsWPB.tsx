"use client";

import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import React from "react";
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
   BEAMS – WPB (H-BEAM) TABLE
   Dimension -> WEIGHT / KG (for a standard 6 m length)
============================================================================ */
type SizeKey =
  | "100×100"
  | "125×125"
  | "150×150"
  | "200×200"
  | "250×250"
  | "300×300"
  | "350×350"
  | "400×400"
  | "500×500";

const WPB_TABLE: Record<SizeKey, number> = {
  "100×100": 102,
  "125×125": 145,
  "150×150": 193,
  "200×200": 300,
  "250×250": 435,
  "300×300": 560,
  "350×350": 810,
  "400×400": 1035,
  "500×500": 1440,
};

const SIZE_KEYS = Object.keys(WPB_TABLE) as SizeKey[];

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
const BeamsWPB: React.FC = () => {
  const { addItem } = useCalculatorList(); // 👈 global list

  const [size, setSize] = React.useState<SizeKey>(SIZE_KEYS[0]);
  const [lengthMm, setLengthMm] = React.useState<number | "">(6000); // default 6 m
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  const kgPer6m = WPB_TABLE[size]; // from table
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

  const handleAddToList = () => {
    if (!Number.isFinite(perMeter) || !Number.isFinite(weightPerPiece)) return;

    const lengthValMm = toNumber(lengthMm, 6000);

    const subtitle = `${size}, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "beams-WPB", // 👈 matches your CalcKey union
      title: "Beam - WPB (H-Beam)",
      subtitle,
      quantity: Q,
      singleWeightKg: weightPerPiece,
      totalWeightKg: totalWeightAll,
      payload: {
        product: "Beam - WPB (H-Beam)",
        size,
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
    <div className="BeamsWPB flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Beams - WPB (H-Beam)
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

          {/* KG (from table, read-only per size) */}
          <div className="flex-1 xl:min-w-[220px]">
            <NumberField
              label="KG (per 6 m)"
              value={kgPer6m}
              onValueChange={() => {}}
              disabled
              inputMode="decimal"
              rightSlot={<span>kg</span>}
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
            <p className="text-xs text-gray-500">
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
              rightSlot={<span></span>}
            />
          </div>
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter">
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
          <strong>Note:</strong> KG values are taken directly from your WPB
          table and treated as the weight of a 6 m length. Calculations scale
          linearly with length and quantity.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage src={IMAGE_URLS.BEAM_WPB} alt="Beams WPB" />
          <p className="mt-6 text-center font-medium">Beams WPB</p>
        </div>
      </div>
    </div>
  );
};

export default BeamsWPB;
