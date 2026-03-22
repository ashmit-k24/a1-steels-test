import React from "react";
import CalculatorOrg from "../Organisms/CalculatorOrg/CalculatorOrg";
import Footer from "../Organisms/Footer/Footer";
import { CalculatorListProvider } from "@/providers/calculatorList/CalculatorListProvider";
import type { PageRecord } from "@/types/page";

interface CalculatorPageProps {
  initialType?: string;
  initialFooterData?: PageRecord | null;
}

const CalculatorPage = ({
  initialType,
  initialFooterData = null,
}: CalculatorPageProps) => {
  return (
    <>
      <CalculatorListProvider>
        <CalculatorOrg initialType={initialType} />
      </CalculatorListProvider>
      <Footer initialFooterData={initialFooterData} />
    </>
  );
};

export default CalculatorPage;
