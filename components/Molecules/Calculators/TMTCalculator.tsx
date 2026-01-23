"use client";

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
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { toast } from "sonner";
import PreviewImage from "@/components/Atoms/Calculator/PreviewImage";
import { IMAGE_URLS } from "@/constants/images.constants";

/* =========================
   TYPES & DATA
========================= */
type TMTSize = 6 | 8 | 10 | 12 | 16 | 20 | 25 | 32;

const TMT_SECTION_WEIGHT: Record<TMTSize, number> = {
  6: 4.74,
  8: 7.5,
  10: 10.3,
  12: 18.8,
  16: 30,
  20: 46,
  25: 76.9723,
  32: 76.9723,
};

const SIZE_OPTIONS: SelectOption[] = Object.keys(TMT_SECTION_WEIGHT).map(
  (d) => ({
    label: `${d} mm`,
    value: Number(d),
  }),
);

function formatKg(n: number) {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

/* =========================
   COMPONENT
========================= */
const TMTCalculator: React.FC = () => {
  const { addItem } = useCalculatorList();

  const [size, setSize] = React.useState<TMTSize>(8);
  const [useRods, setUseRods] = React.useState(true);
  const [useWeight, setUseWeight] = React.useState(false);

  const [rods, setRods] = React.useState<number | "">(1);
  const [weightKg, setWeightKg] = React.useState<number | "">(1);

  const sectionWeight = TMT_SECTION_WEIGHT[size];

  const totalWeight =
    useRods && typeof rods === "number"
      ? rods * sectionWeight
      : typeof weightKg === "number"
        ? weightKg
        : 0;

  const totalRods =
    useWeight && typeof weightKg === "number"
      ? weightKg / sectionWeight
      : typeof rods === "number"
        ? rods
        : 0;

  const handleAdd = () => {
    addItem({
      calcType: "tmt-bars",
      title: "TMT Bars",
      subtitle: `${size} mm`,
      quantity: Math.round(totalRods),
      singleWeightKg: sectionWeight,
      totalWeightKg: totalWeight,
      payload: {
        size_mm: size,
        section_weight_kg: sectionWeight,
        total_rods: totalRods,
        total_weight_kg: totalWeight,
        mode: useRods ? "rods" : "weight",
      },
    });

    toast.success("Added to list", {
      description: "TMT calculation added successfully",
    });
  };

  return (
    <div className="flex flex-col lg:flex-row bg-[#0079560F] rounded-[30px] border border-[#D8D8D8] p-6 gap-8">
      {/* LEFT – Calculator */}
      <div className="w-full lg:w-7/12">
        <p className="text-[22px] font-medium mb-4">TMT Bars Calculator</p>

        <CalculatorInputWrapper>
          {/* Size */}
          <SelectField
            label="Diameter"
            value={size}
            onValueChange={(v) => setSize(v as TMTSize)}
            options={SIZE_OPTIONS}
          />

          {/* Mode */}
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={useRods}
                onChange={() => {
                  setUseRods(true);
                  setUseWeight(false);
                }}
              />
              No of Rods
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={useWeight}
                onChange={() => {
                  setUseWeight(true);
                  setUseRods(false);
                }}
              />
              Weight in KG
            </label>
          </div>

          {/* Inputs */}
          {useRods && (
            <NumberField
              label="No of Rods"
              value={rods}
              onValueChange={setRods}
              integerOnly
              min={1}
              className="justify-start gap-10 mt-3"
            />
          )}

          {useWeight && (
            <NumberField
              label="Weight"
              value={weightKg}
              onValueChange={setWeightKg}
              rightSlot={<span>kg</span>}
              className="justify-start gap-10 mt-3"
            />
          )}
        </CalculatorInputWrapper>

        <CalculatorCardWrapper>
          <CalculatorCard title="Section Weight">
            <h3 className="text-[28px] font-bold text-[#007956]">
              {formatKg(sectionWeight)} kg
            </h3>
          </CalculatorCard>

          <CalculatorCard title="Total Rods">
            <h3 className="text-[28px] font-bold text-[#007956]">
              {formatKg(totalRods)}
            </h3>
          </CalculatorCard>

          <CalculatorCard title="Total Weight">
            <h3 className="text-[28px] font-bold text-[#007956]">
              {formatKg(totalWeight)} kg
            </h3>
          </CalculatorCard>
        </CalculatorCardWrapper>

        <ThemeButton onClick={handleAdd} className="mt-5">
          Add To List
        </ThemeButton>
      </div>

      {/* RIGHT – Preview Image */}
      <div className="w-full lg:w-5/12">
        <div className="border rounded-[24px] bg-[#FAFAFA] px-[30px] pt-[30px] pb-6 border-[#D8D8D8] h-full">
          <PreviewImage src={IMAGE_URLS.TMT_CALCULATOR} alt="TMT Bars" />
          <p className="mt-6 text-center font-medium">TMT Bars</p>
        </div>
      </div>
    </div>
  );
};

export default TMTCalculator;
