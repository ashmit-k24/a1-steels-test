"use client";

import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster position="bottom-right" expand={false} richColors closeButton />
  );
}
