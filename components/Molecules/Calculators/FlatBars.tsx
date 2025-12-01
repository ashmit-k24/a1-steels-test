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
   FLAT BARS LOOKUP (kg per meter)
============================================================================ */
type WidthMM =
  | 12
  | 16
  | 20
  | 25
  | 32
  | 35
  | 40
  | 45
  | 50
  | 53
  | 56
  | 63
  | 65
  | 75
  | 80
  | 100
  | 110
  | 125
  | 150
  | 160
  | 180
  | 200
  | 220
  | 250;

type ThicknessMM = 3 | 5 | 6 | 8 | 10 | 12 | 16 | 18 | 20 | 22 | 25;

type FlatRow = Partial<Record<ThicknessMM, number>>;

const THICKNESSES: ThicknessMM[] = [3, 5, 6, 8, 10, 12, 16, 18, 20, 22, 25];

const FLAT_BARS_TABLE: Record<WidthMM, FlatRow> = {
  12: {
    3: 0.3,
    5: 0.5,
    6: 0.6,
    8: 0.8,
    10: 0.9,
    12: 1.1,
    16: 1.5,
    18: 1.7,
    20: 1.9,
    22: 2.1,
    25: 2.4,
  },
  16: {
    5: 0.6,
    6: 0.8,
    8: 1.0,
    10: 1.3,
    12: 1.5,
    16: 2.0,
    18: 2.3,
    20: 2.5,
    22: 2.8,
    25: 3.1,
  },
  20: {
    3: 0.6,
    5: 0.8,
    6: 0.9,
    8: 1.3,
    10: 1.6,
    12: 1.9,
    16: 2.5,
    18: 2.8,
    20: 3.1,
    22: 3.5,
    25: 3.9,
  },
  25: {
    3: 0.8,
    5: 1.0,
    6: 1.2,
    8: 1.6,
    10: 2.0,
    12: 2.4,
    16: 3.1,
    18: 3.5,
    20: 3.9,
    22: 4.3,
    25: 4.9,
  },
  32: {
    3: 1.1,
    5: 1.3,
    6: 1.5,
    8: 2.0,
    10: 2.4,
    12: 3.0,
    16: 4.0,
    18: 4.5,
    20: 5.0,
    22: 5.5,
    25: 6.3,
  },
  35: { 6: 1.6, 10: 2.8 },
  40: {
    3: 1.4,
    5: 1.6,
    6: 1.9,
    8: 2.5,
    10: 3.1,
    12: 3.8,
    16: 5.0,
    18: 5.7,
    20: 6.3,
    22: 5.9,
    25: 7.8,
  },
  45: { 6: 2.1, 10: 3.5, 12: 4.2 },
  50: {
    3: 1.7,
    5: 2.0,
    6: 2.4,
    8: 3.1,
    10: 3.9,
    12: 4.7,
    16: 6.3,
    18: 7.1,
    20: 7.8,
    22: 8.6,
    25: 9.8,
  },
  53: { 12: 6.7 },
  56: { 12: 7.0 },
  63: {
    5: 2.5,
    6: 3.0,
    8: 4.0,
    10: 4.9,
    12: 5.9,
    16: 7.9,
    18: 8.9,
    20: 9.9,
    22: 10.9,
    25: 12.4,
  },
  65: { 8: 4.1, 10: 5.1, 12: 6.1, 20: 10.2 },
  75: { 8: 4.7, 10: 5.9, 12: 7.1, 20: 11.8, 25: 14.7 },
  80: {
    3: 3.1,
    5: 3.8,
    8: 5.9,
    10: 6.3,
    12: 7.5,
    16: 10.0,
    18: 11.3,
    20: 12.6,
    22: 13.8,
    25: 15.7,
  },
  100: {
    3: 3.9,
    5: 4.7,
    6: 6.3,
    8: 7.8,
    10: 9.4,
    12: 12.6,
    16: 14.0,
    18: 15.7,
    20: 17.5,
    22: 19.6,
  },
  110: {},
  125: {
    3: 4.9,
    5: 5.9,
    6: 7.8,
    8: 9.0,
    12: 11.8,
    16: 15.7,
    18: 17.7,
    20: 19.6,
    22: 21.6,
    25: 25.5,
  },
  150: { 12: 4.1, 16: 18.8, 18: 23.6, 25: 29.4 },
  160: {
    3: 6.3,
    5: 7.5,
    6: 10.0,
    8: 12.6,
    10: 15.1,
    12: 20.1,
    16: 22.6,
    18: 25.1,
    20: 27.6,
    22: 31.4,
  },
  180: { 12: 17.0, 16: 22.6, 18: 25.4, 20: 28.3 },
  200: {
    3: 7.8,
    5: 9.4,
    6: 12.6,
    8: 15.7,
    10: 18.8,
    12: 25.1,
    16: 28.3,
    18: 31.4,
    20: 34.5,
    22: 39.2,
  },
  220: { 20: 34.5 },
  250: {
    3: 9.8,
    5: 11.3,
    6: 15.7,
    8: 19.6,
    10: 23.6,
    12: 31.4,
    16: 35.3,
    18: 39.9,
    20: 43.2,
    22: 49.1,
  },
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
export default function FlatBars() {
  const { addItem } = useCalculatorList(); // 👈 use global list

  const widthKeys = Object.keys(FLAT_BARS_TABLE).map(
    (k) => Number(k) as WidthMM,
  ) as WidthMM[];

  const [width, setWidth] = React.useState<WidthMM>(widthKeys[0]);
  const [thickness, setThickness] = React.useState<ThicknessMM | "">("");
  const [lengthMm, setLengthMm] = React.useState<number | "">(1000); // mm
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"No Paint" | "Self Colour" | "Red">(
    "Self Colour",
  );

  // Allowed thicknesses for selected width (only those with weights)
  const allowed = React.useMemo<ThicknessMM[]>(
    () =>
      THICKNESSES.filter(
        (t) =>
          FLAT_BARS_TABLE[width] &&
          typeof FLAT_BARS_TABLE[width][t] === "number",
      ),
    [width],
  );

  React.useEffect(() => {
    if (allowed.length === 0) {
      setThickness("");
      return;
    }
    if (thickness === "" || !allowed.includes(thickness as ThicknessMM)) {
      setThickness(allowed[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);

  const perMeter =
    thickness === ""
      ? NaN
      : (FLAT_BARS_TABLE[width][thickness as ThicknessMM] as number);
  const Lm = toNumber(lengthMm, 1000) / 1000; // mm → m
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));
  const totalPerPiece = Number.isFinite(perMeter) ? perMeter * Lm : NaN;
  const totalAll = Number.isFinite(totalPerPiece) ? totalPerPiece * Q : NaN;

  // Options
  const widthOptions: SelectOption[] = widthKeys.map((w) => ({
    label: `${w} mm`,
    value: w,
  }));
  const thicknessOptions: SelectOption[] = allowed.map((t) => ({
    label: `${t} mm`,
    value: t,
  }));
  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToList = () => {
    if (!Number.isFinite(perMeter) || !Number.isFinite(totalPerPiece)) {
      // thickness not set / invalid; silently ignore or show toast if you have one
      return;
    }

    const lengthValMm = toNumber(lengthMm, 1000);
    const subtitle = `${width}×${thickness} mm, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "flat-bars",
      title: "Flat Bar",
      subtitle,
      quantity: Q,
      singleWeightKg: totalPerPiece, // per piece
      totalWeightKg: totalAll,
      payload: {
        width_mm: width,
        thickness_mm: thickness === "" ? null : (thickness as number),
        length_mm: lengthValMm,
        length_m: Lm,
        quantity: Q,
        paint,
        weight_per_meter_kg: perMeter,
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
    <div className="FlatBars flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full xl:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">FLAT BARS</p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Width */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Width (mm)"
                value={width}
                onValueChange={(v) => setWidth(Number(v) as WidthMM)}
                options={widthOptions}
              />
            </div>

            {/* Thickness (scoped to Width) */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Thickness (mm)"
                value={thickness === "" ? "" : (thickness as number)}
                onValueChange={(v) => setThickness(Number(v) as ThicknessMM)}
                options={thicknessOptions}
                placeholder={
                  allowed.length ? "Select thickness" : "Not available"
                }
                disabled={!allowed.length}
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
          <div className="flex-1 min-w-[220px]">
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
          <CalculatorCard title="Weight per meter">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(perMeter)} kg/m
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
          <strong>Note:</strong> Thickness options are filtered based on the
          selected width, using your table. Add any missing cells to{" "}
          <code>FLAT_BARS_TABLE</code> and they’ll appear instantly.
        </p>
      </div>

      <div className="w-full xl:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage src={IMAGE_URLS.FLAT_BARS} alt="FLAT_BARS" />
          <p className="mt-6 text-center font-medium">Flat bars</p>
        </div>
      </div>
    </div>
  );
}
