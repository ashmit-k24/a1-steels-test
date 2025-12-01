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
   EQUAL ANGLES — LOOKUP (kg per meter)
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
  const { addItem } = useCalculatorList(); // 👈 global list hook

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

  const handleAddToList = () => {
    if (!Number.isFinite(perMeter) || !Number.isFinite(totalPerPiece)) {
      return;
    }

    const lengthValMm = toNumber(lengthMm, 1000);
    const subtitle = `${dimension}, t=${thickness} mm, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "equal-angles-calculator",
      title: "Equal Angle",
      subtitle,
      quantity: Q,
      singleWeightKg: totalPerPiece, // per piece for this length
      totalWeightKg: totalAll,
      payload: {
        dimension,
        thickness_mm: thickness === "" ? null : Number(thickness),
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
    <div className="EqualAnglesCalculator flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          EQUAL ANGLES
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Dimension (mm × mm)"
                value={dimension}
                onValueChange={(v) => setDimension(v as DimKey)}
                options={dimensionOptions}
              />
            </div>

            {/* Thickness (scoped by dimension) */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Thickness (mm)"
                value={thickness === "" ? "" : Number(thickness)}
                onValueChange={(v) => setThickness(Number(v))}
                options={thicknessOptions}
                placeholder={
                  allowedThicknesses.length
                    ? "Select thickness"
                    : "Not available"
                }
                disabled={!allowedThicknesses.length}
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
          <strong>Note:</strong> Thickness options are filtered from your table
          for the chosen dimension. Update <code>EQUAL_ANGLE_TABLE</code> with
          any new cells and the UI updates automatically.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage src={IMAGE_URLS.EQUAL_ANGLES} alt="Equal angles" />
          <p className="mt-6 text-center font-medium">Equal angles</p>
        </div>
      </div>
    </div>
  );
}
