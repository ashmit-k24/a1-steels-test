"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";

// Constants
const STEEL_DENSITY = 7850; // kg/m^3

function toNumber(v: number | "", fallback = 0) {
  return typeof v === "number" && !Number.isNaN(v) ? v : fallback;
}

// weight(kg) = t(mm) * w(mm) * l(mm) * 7.85e-6
function calcSinglePieceKg(t_mm: number, w_mm: number, l_mm: number) {
  return t_mm * w_mm * l_mm * (STEEL_DENSITY * 1e-9);
}

function formatKg(n: number) {
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(n);
}

export default function SteelSheetCalculator() {
  const [inputs, setInputs] = React.useState({
    t: 1,
    w: 1000,
    l: 2000,
    pieces: 1,
  });

  const setField = (key: keyof typeof inputs) => (v: number | "") =>
    setInputs((s) => ({ ...s, [key]: v }));

  const t = toNumber(inputs.t);
  const w = toNumber(inputs.w);
  const l = toNumber(inputs.l);
  const pieces = Math.max(1, Math.floor(toNumber(inputs.pieces, 1)));

  const singleKg = calcSinglePieceKg(t, w, l);
  const totalKg = singleKg * pieces;

  return (
    <div className="SteelSheetCalculator">
      {/* Preview Image */}
      <PreviewImage
        src="/assets/img/preview-a1steels.webp"
        alt="A1 Steels Preview"
      />

      <div className="bg-[#FAFAFA] border rounded-[6px] border-[#D8D8D8] p-8">
        <CalculatorInputWrapper>
          <NumberField
            label="Thickness, t"
            value={inputs.t}
            onValueChange={setField("t")}
            placeholder="e.g. 1"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Width, W"
            value={inputs.w}
            onValueChange={setField("w")}
            placeholder="e.g. 1000"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Length, L"
            value={inputs.l}
            onValueChange={setField("l")}
            placeholder="e.g. 2000"
            inputMode="decimal"
            rightSlot={<span>mm</span>}
          />
          <NumberField
            label="Number of pieces"
            value={inputs.pieces}
            onValueChange={setField("pieces")}
            placeholder="e.g. 1"
            inputMode="numeric"
            integerOnly
            min={1}
            rightSlot={<span>pcs</span>}
          />
        </CalculatorInputWrapper>

        {/* Card Wrapper with Cards for displaying weight information */}
        <CalculatorCardWrapper>
          <CalculatorCard title="Single piece weight">
            <div className="text-2xl font-bold">{formatKg(singleKg)} kg</div>
          </CalculatorCard>
          <CalculatorCard title="Total weight">
            <div className="text-2xl font-bold">{formatKg(totalKg)} kg</div>
          </CalculatorCard>
        </CalculatorCardWrapper>
      </div>
    </div>
  );
}
