"use client";

import React from "react";
import Breadcrumb from "@/components/Atoms/BreadCrumb/Breadcrumb";
import SeamlessPipeCircularCalculator from "@/components/Molecules/Calculators/SeamlessPipeCircularCalculator";
import SteelSheetCalculator from "@/components/Molecules/Calculators/SteelSheetCalculator";
import {
  CalculatorFilterButton,
  CalculatorFilterGroup,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import HollowCircularSectionCalculator from "@/components/Molecules/Calculators/HollowCircularSectionCalculator";
import HollowSquareSectionCalculator from "@/components/Molecules/Calculators/HollowSquareSectionCalculator";

type CalcKey = "steel" | "pipe" | "hollow-circle" | "hollow-square";

const calcOptions: { label: string; value: CalcKey }[] = [
  { label: "Steel Sheet Calculator", value: "steel" },
  { label: "Seamless Pipe (Circular)", value: "pipe" },
  { label: "Hollow structural sections -circular", value: "hollow-circle" },
  { label: "Hollow structural sections -square", value: "hollow-square" },
];

const CalculatorOrg = () => {
  const [selectedCalc, setSelectedCalc] = React.useState<CalcKey>("steel");

  const renderCalculator = () => {
    switch (selectedCalc) {
      case "steel":
        return <SteelSheetCalculator />;
      case "pipe":
        return <SeamlessPipeCircularCalculator />;
      case "hollow-circle":
        return <HollowCircularSectionCalculator />;
      case "hollow-square":
        return <HollowSquareSectionCalculator />;
      default:
        return (
          <div className="p-6 border rounded-md bg-gray-50 text-gray-600">
            Select a calculator from the left panel.
          </div>
        );
    }
  };

  return (
    <div className="CalculatorOrg min-h-screen py-10">
      <div className="container">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Calculator" }]}
        />

        <div className="flex justify-between gap-6">
          {/* Sidebar Filter */}
          <aside className="calculator w-3/12">
            <h2 className="mb-6 text-lg font-semibold">CALCULATOR</h2>

            <CalculatorFilterGroup>
              {calcOptions.map((opt) => (
                <CalculatorFilterButton
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                  active={selectedCalc === opt.value}
                  onSelect={(v) => setSelectedCalc(v as CalcKey)}
                />
              ))}
            </CalculatorFilterGroup>
          </aside>

          {/* Calculator Input Section */}
          <section className="input-below w-5/12">
            <h2 className="mb-6 text-lg font-semibold">Input Below:</h2>
            {renderCalculator()}
          </section>

          {/* Products Section */}
          <aside className="products w-5/12">
            <h2 className="mb-6 text-lg font-semibold">Products</h2>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CalculatorOrg;
