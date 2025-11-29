"use client";

import { ProductProvider } from "@/context/ProductContext";
import { QueryProvider } from "./QueryProvider";
import SmoothScrollWrapper from "./SmoothScrollWrapper";

export function ContextProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <SmoothScrollWrapper>
        <ProductProvider>{children}</ProductProvider>
      </SmoothScrollWrapper>
    </QueryProvider>
  );
}
