"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

// ---- Types ----
export type CalculatorType =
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
  | "beams-WPB"
  | "tmt-bars";

export interface CalculatorListItem {
  id: string;
  calcType: CalculatorType;
  title: string;
  subtitle?: string;
  quantity: number;
  singleWeightKg?: number;
  totalWeightKg?: number;
  payload?: Record<string, unknown>;
}

interface CalculatorListContextValue {
  items: CalculatorListItem[];
  addItem: (item: Omit<CalculatorListItem, "id">) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
}

const CalculatorListContext = createContext<CalculatorListContextValue | null>(
  null,
);

const STORAGE_KEY = "calculator_list_items_v1";

export function CalculatorListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CalculatorListItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CalculatorListItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore errors
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as CalculatorListItem[];
          setItems(parsed);
        } catch {}
      } else if (e.key === STORAGE_KEY && !e.newValue) {
        setItems([]);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, isInitialized]);

  const addItem: CalculatorListContextValue["addItem"] = (item) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((it) => it.title === item.title);

      if (existingIndex !== -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          ...item,
          id: next[existingIndex].id,
        };
        return next;
      }

      return [
        ...prev,
        {
          ...item,
          id: crypto.randomUUID(),
        },
      ];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const clearItems = () => setItems([]);

  return (
    <CalculatorListContext.Provider
      value={{ items, addItem, removeItem, clearItems }}
    >
      {children}
    </CalculatorListContext.Provider>
  );
}

// ---- Custom hook ----
export function useCalculatorList() {
  const ctx = useContext(CalculatorListContext);
  if (!ctx) {
    throw new Error(
      "useCalculatorList must be used inside a CalculatorListProvider",
    );
  }
  return ctx;
}
