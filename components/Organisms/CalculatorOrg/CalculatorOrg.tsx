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
import RoundSteelBarsCalculator from "@/components/Molecules/Calculators/RoundSteelBarsCalculator";
import SquareSteelBars from "@/components/Molecules/Calculators/SquareSteelBars";
import FlatBars from "@/components/Molecules/Calculators/FlatBars";
import EqualAnglesCalculator from "@/components/Molecules/Calculators/EqualAnglesCalculator";
import UnEqualAngles from "@/components/Molecules/Calculators/UnEqualAngles";
import ChannelISMC from "@/components/Molecules/Calculators/ChannelISMC";
import BeamsISMB from "@/components/Molecules/Calculators/BeamsISMB";
import BeamsNPB from "@/components/Molecules/Calculators/BeamsNPB";
import BeamsWPB from "@/components/Molecules/Calculators/BeamsWPB";

type CalcKey =
  | "steel"
  | "pipe"
  | "hollow-circle"
  | "hollow-square"
  | "round-steel-bars"
  | "square-steel-bars"
  | "flat-bars"
  | "equal-angles-calculator"
  | "unequal-angles"
  | "channel-ISMC"
  | "beams-ISMC"
  | "beams-NPB"
  | "beams-WPB";

const calcOptions: { label: string; value: CalcKey }[] = [
  { label: "Steel Sheet Calculator", value: "steel" },
  { label: "Seamless Pipe (Circular)", value: "pipe" },
  { label: "Hollow structural sections -circular", value: "hollow-circle" },
  { label: "Hollow structural sections -square", value: "hollow-square" },
  { label: "Round Steel bars", value: "round-steel-bars" },
  { label: "Square Steel Bars", value: "square-steel-bars" },
  { label: "Flat bars", value: "flat-bars" },
  { label: "Equal Angles", value: "equal-angles-calculator" },
  { label: "Unequal Angles", value: "unequal-angles" },
  { label: "Channel-ISMC", value: "channel-ISMC" },
  { label: "Beams-ISMB", value: "beams-ISMC" },
  { label: "Beams-NPB", value: "beams-NPB" },
  { label: "Beams-WPB", value: "beams-WPB" },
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
      case "round-steel-bars":
        return <RoundSteelBarsCalculator />;
      case "square-steel-bars":
        return <SquareSteelBars />;
      case "flat-bars":
        return <FlatBars />;
      case "equal-angles-calculator":
        return <EqualAnglesCalculator />;
      case "unequal-angles":
        return <UnEqualAngles />;
      case "channel-ISMC":
        return <ChannelISMC />;
      case "beams-NPB":
        return <BeamsISMB />;
      case "beams-ISMC":
        return <BeamsNPB />;
      case "beams-WPB":
        return <BeamsWPB />;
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
