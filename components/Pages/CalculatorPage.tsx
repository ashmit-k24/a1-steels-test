import React from "react";
import CalculatorOrg from "../Organisms/CalculatorOrg/CalculatorOrg";
import Footer from "../Organisms/Footer/Footer";
import { CalculatorListProvider } from "@/providers/calculatorList/CalculatorListProvider";

interface CalculatorPageProps {
  initialType?: string;
}

const CalculatorPage = ({ initialType }: CalculatorPageProps) => {
  return (
    <>
      <CalculatorListProvider>
        <CalculatorOrg initialType={initialType} />
      </CalculatorListProvider>
      <Footer />
    </>
  );
};

export default CalculatorPage;
