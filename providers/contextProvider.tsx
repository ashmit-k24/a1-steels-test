"use client";

import { ProductProvider } from "@/context/ProductContext";
import { QueryProvider } from "./QueryProvider";
import SmoothScrollWrapper from "./SmoothScrollWrapper";
import { CalculatorListProvider } from "./calculatorList/CalculatorListProvider";

export function ContextProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <SmoothScrollWrapper>
        <ProductProvider>
          <CalculatorListProvider>{children}</CalculatorListProvider>
        </ProductProvider>
      </SmoothScrollWrapper>
    </QueryProvider>
  );
}
