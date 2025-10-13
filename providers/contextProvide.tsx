"use client";

import { QueryProvider } from "./QueryProvider";

export function ContextProvider({ children }: { children: React.ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
