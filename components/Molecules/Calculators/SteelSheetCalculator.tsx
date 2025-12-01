"use client";

import React from "react";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import NumberField from "@/components/Atoms/Calculator/NumberField";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider"; // 👈 new
import { toast } from "sonner";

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

  const { addItem } = useCalculatorList(); // 👈 from our hook

  const setField = (key: keyof typeof inputs) => (v: number | "") =>
    setInputs((s) => ({ ...s, [key]: v }));

  const t = toNumber(inputs.t);
  const w = toNumber(inputs.w);
  const l = toNumber(inputs.l);
  const pieces = Math.max(1, Math.floor(toNumber(inputs.pieces, 1)));

  const singleKg = calcSinglePieceKg(t, w, l);
  const totalKg = singleKg * pieces;

  const handleAddToList = () => {
    // You can format a nice subtitle for the side list
    const subtitle = `t=${t} mm, W=${w} mm, L=${l} mm, Qty=${pieces}`;

    addItem({
      calcType: "steel",
      title: "Steel Sheet",
      subtitle,
      quantity: pieces,
      singleWeightKg: singleKg,
      totalWeightKg: totalKg,
      payload: {
        t,
        w,
        l,
        pieces,
      },
    });

    toast.success("Added to list", {
      description: "Your item has been added successfully.",
      duration: 2000,
    });
  };

  return (
    <div className="SteelSheetCalculator flex flex-col lg:flex-row bg-[#0079560F] py-[25px] pl-3 pr-6 md:pr-8 lg:px-[20px] xl:px-[35px] gap-10 xl:gap-20 rounded-[30px] border border-[#D8D8D8]">
      <div className="w-full lg:w-7/12">
        <CalculatorInputWrapper>
          <p className="text-[20px] xl:text-[24px] font-medium mb-3">
            Input your values in the fields below:
          </p>
          <NumberField
            label="Thickness, T"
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

        <CalculatorCardWrapper>
          <CalculatorCard title="Single piece weight" className="">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(singleKg)} kg
            </h3>
          </CalculatorCard>
          <CalculatorCard title="Total weight">
            <h3 className="text-[24px] md:text-[28px] xl:text-[34px] font-bold text-[#007956]">
              {formatKg(totalKg)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton className="mt-5" onClick={handleAddToList}>
          Add To List
        </ThemeButton>
      </div>

      {/* Preview Image */}
      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-0 lg:pt-[30px] xl:pt-[50px] pb-4 xl:pb-[30px] border-[#D8D8D8] h-auto">
          <PreviewImage
            src={IMAGE_URLS.STEEL_SHEET_AND_PLATES}
            alt="Steel sheets and plates"
          />
          <p className="mt-6 text-center font-medium">Steel Sheet Calculator</p>
        </div>
      </div>
    </div>
  );
}
