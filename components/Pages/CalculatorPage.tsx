import React from "react";
import CalculatorOrg from "../Organisms/CalculatorOrg/CalculatorOrg";
import Footer from "../Organisms/Footer/Footer";
import { CalculatorListProvider } from "@/providers/calculatorList/CalculatorListProvider";

const CalculatorPage = () => {
  return (
    <>
      <CalculatorListProvider>
        <CalculatorOrg />
      </CalculatorListProvider>
      <Footer />
    </>
  );
};

export default CalculatorPage;
