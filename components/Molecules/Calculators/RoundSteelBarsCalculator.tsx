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
   CONFIG
   - DIAMETERS for solid round bars (mm)
   - THICKNESS_BY_ROUND: if a diameter appears in your shared table (like SHS/CHS),
     put its allowed thickness list here to show the Thickness dropdown for that size.
     If not present (default), thickness UI stays hidden (solid bar mode).
============================================================================ */
const DIAMETERS_MM = [
  5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 26, 32, 36, 40, 45, 50, 56, 63, 80,
  90, 100, 110, 125, 140, 160, 180, 200,
] as const;

type DiaKey = (typeof DIAMETERS_MM)[number];

// If some round sizes share the same “size → thickness” scoping table (like hollow),
// fill this object. For now it's empty so all are treated as solid.
const THICKNESS_BY_ROUND: Partial<Record<DiaKey, number[]>> = {};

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

/** Solid round bar weight (kg/m) = (π/4) * d^2 * ρ * 1e-6
 *  d in mm, ρ=7850 kg/m³ for MS by default
 */
function kgPerMeter_SolidRound(d_mm: number, density = 7850) {
  const area_mm2 = (Math.PI / 4) * d_mm * d_mm;
  return area_mm2 * (density * 1e-6);
}

/** Hollow round (pipe) if thickness is provided
 *  kg/m = (π/4) * (Do^2 - Di^2) * ρ * 1e-6
 */
function kgPerMeter_HollowRound(Do_mm: number, t_mm: number, density = 7850) {
  const Di = Math.max(Do_mm - 2 * t_mm, 0);
  const area_mm2 = (Math.PI / 4) * (Do_mm * Do_mm - Di * Di);
  return area_mm2 * (density * 1e-6);
}

/* ============================================================================
   COMPONENT
============================================================================ */
export default function RoundSteelBarsCalculator() {
  // Defaults
  const [diameter, setDiameter] = React.useState<DiaKey>(DIAMETERS_MM[0]);
  const [lengthM, setLengthM] = React.useState<number | "">(1);
  const [qty, setQty] = React.useState<number | "">(1);
  const [paint, setPaint] = React.useState<"Self Colour" | "Red" | "No Paint">(
    "Self Colour",
  );

  const { addItem } = useCalculatorList(); // 👈 use global list

  // If this diameter has allowed thicknesses (shared table), show thickness dropdown.
  const allowedThickness = THICKNESS_BY_ROUND[diameter] ?? null;
  const [thickness, setThickness] = React.useState<number | "">("");

  // Keep thickness valid when diameter changes
  React.useEffect(() => {
    if (!allowedThickness) {
      setThickness(""); // solid bar mode
    } else {
      if (thickness === "" || !allowedThickness.includes(Number(thickness))) {
        setThickness(allowedThickness[0]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diameter]);

  // Compute weights
  const L = toNumber(lengthM, 1);
  const Q = Math.max(1, Math.floor(toNumber(qty, 1)));

  const isHollow = allowedThickness && thickness !== "";
  const wPerM = isHollow
    ? kgPerMeter_HollowRound(diameter, Number(thickness))
    : kgPerMeter_SolidRound(diameter);

  const totalWeightEach = wPerM * L; // kg per piece for the entered length
  const totalWeightAll = totalWeightEach * Q; // kg for quantity

  // Options
  const diaOptions: SelectOption[] = DIAMETERS_MM.map((d) => ({
    label: `${d} mm`,
    value: d,
  }));

  const thicknessOptions: SelectOption[] = (allowedThickness ?? []).map(
    (t) => ({
      label: t,
      value: t,
    }),
  );

  const paintOptions: SelectOption[] = [
    { label: "No Paint", value: "No Paint" },
    { label: "Self Colour", value: "Self Colour" },
    { label: "Red", value: "Red" },
  ];

  const handleAddToList = () => {
    const parts: string[] = [
      `${diameter} mm`,
      `L=${L}`,
      `Qty=${Q}`,
      `Paint: ${paint}`,
    ];
    if (isHollow) {
      parts.splice(1, 0, `t=${thickness} mm (hollow)`);
    } else {
      parts.splice(1, 0, "solid");
    }

    const subtitle = parts.join(", ");

    addItem({
      calcType: "round-steel-bars",
      title: "Round Steel Bar",
      subtitle,
      quantity: Q,
      singleWeightKg: totalWeightEach, // per piece, for given length
      totalWeightKg: totalWeightAll,
      payload: {
        diameter_mm: diameter,
        thickness_mm: isHollow ? Number(thickness) : null,
        mode: isHollow ? "hollow" : "solid",
        length: L,
        quantity: Q,
        paint,
        weight_per_meter_kg: wPerM,
        total_weight_per_piece_kg: totalWeightEach,
        total_weight_all_kg: totalWeightAll,
      },
    });

    toast.success("Added to list", {
      description: "Your item has been added successfully.",
      duration: 2000,
    });
  };

  return (
    <div className="RoundSteelBarsCalculator flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <p className="text-[20px] xl:text-[24px] font-medium mb-3">
          Round Steel bars
        </p>

        <CalculatorInputWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-3">
            {/* Diameter */}
            <div className="flex-1 xl:min-w-[220px]">
              <SelectField
                label="Diameter (mm)"
                value={diameter}
                onValueChange={(v) => setDiameter(Number(v) as DiaKey)}
                options={diaOptions}
              />
            </div>

            {/* Thickness (only when diameter is mapped in shared table) */}
            {allowedThickness ? (
              <div className="flex-1 xl:min-w-[220px]">
                <SelectField
                  label="Thickness (mm)"
                  value={thickness === "" ? "" : Number(thickness)}
                  onValueChange={(v) => setThickness(Number(v))}
                  options={thicknessOptions}
                  placeholder="Select thickness"
                />
              </div>
            ) : null}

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

          {/* Length */}
          <div className="flex-1 min-w-[220px]">
            <NumberField
              label="Length"
              value={lengthM}
              onValueChange={setLengthM}
              placeholder="e.g. 1000"
              inputMode="decimal"
              rightSlot={<span>mm</span>}
            />
            <p className="text-xs text-gray-500 mt-0.5 mb-1">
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
              rightSlot={<span />}
            />
          </div>
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Weight per meter">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(wPerM)} kg/m
            </h3>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalWeightEach)} kg
            </h3>
          </CalculatorCard>

          <CalculatorCard title={`Total weight (× ${Q} pcs)`}>
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalWeightAll)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <div className="mt-4 xl:mt-6 flex items-center gap-3">
          <ThemeButton onClick={handleAddToList} className="mt-5">
            Add To List
          </ThemeButton>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          <strong>Note:</strong> Thickness appears only for sizes that exist in
          your shared table (Square & Round). Otherwise, calculation assumes a{" "}
          <b>solid bar</b>.
        </p>
      </div>

      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.ROUNDED_steel_bar}
            alt="Calculate for: Round steel bars"
          />
          <p className="mt-6 text-center font-medium">
            Calculate for: Round steel bars
          </p>
        </div>
      </div>
    </div>
  );
}
