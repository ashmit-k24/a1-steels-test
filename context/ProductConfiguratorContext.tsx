"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { SpecificationGroupItem } from "@/types/product";
import {
  pruneInvalidSelections,
  getAllLabels,
  getAllowedValues,
} from "@/utils/variantEngine";

type SelectedMap = Record<string, string | undefined>;

type Ctx = {
  /** Raw variant groups */
  groups: SpecificationGroupItem[];

  /** Current selection */
  selected: SelectedMap;

  /** All filter labels (order preserved from data) */
  labels: string[];

  /** Matrix axes (ALWAYS 2 labels max) */
  matrixAxes: {
    vertical: string;
    horizontal: string;
  } | null;

  /** Initialize / update groups */
  setGroups: (groups: SpecificationGroupItem[]) => void;

  /** Dependency-aware single setter */
  setValue: (label: string, value: string) => void;

  /** Dependency-aware multi setter (matrix clicks) */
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

  /* ------------------------------------------------
     Derived labels (single source of truth)
  ------------------------------------------------- */
  const labels = useMemo(() => getAllLabels(groups), [groups]);

  /* ------------------------------------------------
     Matrix axes = first 2 labels only
     (dynamic, no hard-coding)
  ------------------------------------------------- */
  const matrixAxes = useMemo(() => {
    if (labels.length < 2) return null;
    return {
      vertical: labels[0],
      horizontal: labels[1],
    };
  }, [labels]);

  /* ------------------------------------------------
     Set groups + prune selection
  ------------------------------------------------- */
  const setGroups = (g: SpecificationGroupItem[]) => {
    _setGroups(g);

    setSelected((prev) => {
      // if user already has selections, keep them
      if (Object.keys(prev).length > 0) {
        return pruneInvalidSelections(g, prev);
      }

      // 🔑 AUTO-SELECT FIRST VALUE PER LABEL
      const initial: SelectedMap = {};

      const labels = getAllLabels(g);

      labels.forEach((label) => {
        const allowed = getAllowedValues(g, {}, label);
        if (allowed.length > 0) {
          initial[label] = allowed[0];
        }
      });

      return initial;
    });
  };

  /* ------------------------------------------------
     Single value setter
  ------------------------------------------------- */
  const setValue = (label: string, value: string) => {
    setSelected((prev) =>
      pruneInvalidSelections(groups, { ...prev, [label]: value }),
    );
  };

  /* ------------------------------------------------
     Multi-value setter (USED BY MATRIX)
  ------------------------------------------------- */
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
      labels,
      matrixAxes,
      setGroups,
      setValue,
      setValues,
      clearValue,
      clearAll,
    }),
    [groups, selected, labels, matrixAxes],
  );

  return (
    <ProductConfiguratorContext.Provider value={value}>
      {children}
    </ProductConfiguratorContext.Provider>
  );
};
