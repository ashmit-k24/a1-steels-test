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
   UNEQUAL ANGLES — LOOKUP (kg per meter)
   Thickness headers: 3, 4, 5, 6, 8, 10, 12, 16 (mm)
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
  const { addItem } = useCalculatorList(); // 👈 global list hook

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

  const handleAddToList = () => {
    if (!Number.isFinite(perMeter) || !Number.isFinite(totalPerPiece)) {
      return;
    }

    const lengthValMm = toNumber(lengthMm, 1000);

    const subtitle = `${dimension}, t=${thickness} mm, L=${lengthValMm} mm, Qty=${Q}, Paint: ${paint}`;

    addItem({
      calcType: "unequal-angles",
      title: "Unequal Angle",
      subtitle,
      quantity: Q,
      singleWeightKg: totalPerPiece, // per piece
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
    <div className="UnEqualAngles flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          UNEQUAL ANGLES
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Dimension (A × B)"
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
          <strong>Note:</strong> Thickness options are filtered strictly by your
          table for the chosen dimension. Update{" "}
          <code>UNEQUAL_ANGLE_TABLE</code> to add/remove pairs and the UI
          updates automatically.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage src={IMAGE_URLS.UNEQUAL_ANGLES} alt="Unequal angles" />
          <p className="mt-6 text-center font-medium">Unequal angles</p>
        </div>
      </div>
    </div>
  );
}
