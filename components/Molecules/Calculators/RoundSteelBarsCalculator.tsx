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
/** Example (uncomment & edit if you actually have table values for certain ODs)
const THICKNESS_BY_ROUND: Partial<Record<DiaKey, number[]>> = {
  90: [2, 2.5, 2.9, 3.2, 3.5, 4],   // if 90mm is a pipe in your table
  114: [1.6, 2, 2.5, 3, 3.5, 4],
};
*/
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

  // Add to cart (stub)
  const handleAddToCart = () => {
    const payload = {
      product: "Round Steel Bar",
      diameter_mm: diameter,
      thickness_mm: isHollow ? Number(thickness) : null,
      mode: isHollow ? "hollow" : "solid",
      length_m: L,
      quantity: Q,
      paint,
      weight_per_meter_kg: wPerM,
      total_weight_per_piece_kg: totalWeightEach,
      total_weight_all_kg: totalWeightAll,
    };
    console.log("ADD_TO_CART", payload);
    // hook to your cart/store here
  };

  return (
    <div className="RoundSteelBarsCalculator">
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="Round Steel Bars"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <p className="text-sm text-gray-600 mb-4">Round Steel bars</p>

        <CalculatorInputWrapper>
          {/* Diameter */}
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="Diameter (mm)"
              value={diameter}
              onValueChange={(v) => setDiameter(Number(v) as DiaKey)}
              options={diaOptions}
            />
          </div>

          {/* Thickness (only when diameter is mapped in shared table) */}
          {allowedThickness ? (
            <div className="flex-1 min-w-[220px]">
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
          <div className="flex-1 min-w-[220px]">
            <SelectField
              label="ShotBlast Paint"
              value={paint}
              onValueChange={(v) => setPaint(v as typeof paint)}
              options={paintOptions}
            />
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
            <div className="text-2xl font-bold">{formatKg(wPerM)} kg/m</div>
          </CalculatorCard>

          <CalculatorCard title="Total weight (per piece)">
            <div className="text-2xl font-bold">
              {formatKg(totalWeightEach)} kg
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
          <strong>Note:</strong> Thickness appears only for sizes that exist in
          your shared table (Square & Round). Otherwise, calculation assumes a{" "}
          <b>solid bar</b>.
        </p>
      </div>
    </div>
  );
}
