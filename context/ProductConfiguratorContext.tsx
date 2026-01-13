"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { SpecificationGroupItem } from "@/types/product";
import {
  pruneInvalidSelections,
  getAllLabels,
  getAllowedValues,
} from "@/utils/variantEngine";

type SelectedMap = Record<string, string | undefined>;

type Ctx = {
  groups: SpecificationGroupItem[];
  selected: SelectedMap;

  /** 🔑 numeric length for calculations */
  length: number;
  setLength: (value: number) => void;

  labels: string[];
  matrixAxes: {
    vertical: string;
    horizontal: string;
  } | null;

  setGroups: (groups: SpecificationGroupItem[]) => void;
  setValue: (label: string, value: string) => void;
  setValues: (values: Record<string, string>) => void;
  clearValue: (label: string) => void;
  clearAll: () => void;
};

const ProductConfiguratorContext = createContext<Ctx | null>(null);

export const useProductConfigurator = () => {
  const ctx = useContext(ProductConfiguratorContext);
  if (!ctx) throw new Error("Wrap with ProductConfiguratorProvider");
  return ctx;
};

export const ProductConfiguratorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [groups, _setGroups] = useState<SpecificationGroupItem[]>([]);
  const [selected, setSelected] = useState<SelectedMap>({});
  const [length, setLength] = useState<number>(6); // ✅ NUMBER ONLY
  const hasInitializedRef = useRef(false);

  const labels = useMemo(() => getAllLabels(groups), [groups]);

  const matrixAxes = useMemo(() => {
    if (labels.length < 2) return null;
    return {
      vertical: labels[0],
      horizontal: labels[1],
    };
  }, [labels]);

  const setGroups = (g: SpecificationGroupItem[]) => {
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    _setGroups(g);

    setSelected(() => {
      const initial: SelectedMap = {};

      // 🔑 derive labels DIRECTLY from g
      const labelsFromData = getAllLabels(g);

      labelsFromData.forEach((label) => {
        const allowed = getAllowedValues(g, {}, label);
        if (allowed.length > 0) {
          initial[label] = allowed[0]; // ✅ FIRST VALUE
        }
      });

      return initial;
    });
  };

  const setValue = (label: string, value: string) => {
    setSelected((prev) =>
      pruneInvalidSelections(groups, { ...prev, [label]: value }),
    );
  };

  const setValues = (values: Record<string, string>) => {
    setSelected((prev) =>
      pruneInvalidSelections(groups, { ...prev, ...values }),
    );
  };

  const clearValue = (label: string) => {
    setSelected((prev) => {
      const next = { ...prev };
      delete next[label];
      return pruneInvalidSelections(groups, next);
    });
  };

  const clearAll = () => setSelected({});

  const value = useMemo(
    () => ({
      groups,
      selected,
      length,
      setLength,
      labels,
      matrixAxes,
      setGroups,
      setValue,
      setValues,
      clearValue,
      clearAll,
    }),
    [groups, selected, labels, matrixAxes, length],
  );

  return (
    <ProductConfiguratorContext.Provider value={value}>
      {children}
    </ProductConfiguratorContext.Provider>
  );
};
