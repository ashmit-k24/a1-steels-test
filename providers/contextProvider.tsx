"use client";

import { QueryProvider } from "./QueryProvider";
import SmoothScrollWrapper from "./SmoothScrollWrapper";

export function ContextProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <SmoothScrollWrapper>{children}</SmoothScrollWrapper>
    </QueryProvider>
  );
}
