"use client";

import React, {
  createContext,
  useCallback,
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
  getWeightPerMeter,
} from "@/utils/variantEngine";
import { resolveFieldLink } from "@/utils/resolveFieldLink";
import { evaluateFormula } from "@/utils/evaluateFormula";

type SelectedMap = Record<string, string | undefined>;

type CalculationItem =
  | {
      acf_fc_layout: "filter_name";
      name: string;
      label: string;
      field_link: string;
    }
  | {
      acf_fc_layout: "output_field";
      name: string;
      label?: string;
      formula: string;
    };

type Ctx = {
  groups: SpecificationGroupItem[];
  selected: SelectedMap;

  /** 🔑 numeric length for calculations */
  length: number;
  setLength: (value: number) => void;

  /** Selected brand */
  brand: string;
  setBrand: (value: string) => void;

  /** Calculation data from ACF */
  calculation: CalculationItem[];
  setCalculation: (calc: CalculationItem[]) => void;

  /** Computed single piece weight (kg) */
  singlePieceWeight: number | null;

  /** Computed weight per meter (kg/m) */
  weightPerMeter: number | null;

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
  const [brand, setBrand] = useState<string>("Tata Steel"); // Default brand
  const [calculation, setCalculation] = useState<CalculationItem[]>([]);
  const hasInitializedRef = useRef(false);

  const labels = useMemo(() => getAllLabels(groups), [groups]);

  const matrixAxes = useMemo(() => {
    if (labels.length < 2) return null;
    return {
      vertical: labels[0],
      horizontal: labels[1],
    };
  }, [labels]);

  /* -------------------------------------------------
     Computed Single Piece Weight
  ------------------------------------------------- */
  const singlePieceWeight = useMemo(() => {
    // 1. weightPerMeter * length (Priority 1)
    const weightPerMeter = getWeightPerMeter(groups, selected);
    console.log(weightPerMeter, "weightPerMeter");
    if (weightPerMeter && length) {
      return weightPerMeter * length;
    }

    // 2. Fallback to calculation "Total weight" (Priority 2)
    if (calculation.length > 0) {
      const resolvedInputs: Record<string, number | null> = {};

      calculation.forEach((item) => {
        if (item.acf_fc_layout === "filter_name") {
          resolvedInputs[item.name] = resolveFieldLink(
            groups,
            selected,
            item.field_link,
          );
        }
      });

      resolvedInputs["WeightPerMeter"] = weightPerMeter;
      resolvedInputs["Length"] = length;

      const totalWeightCalc = calculation.find((v) => {
        if (v.acf_fc_layout !== "output_field") return false;
        const normalized = v.name.toLowerCase().replace(/\s+/g, "");
        return (
          normalized === "totalweight" ||
          normalized === "weight" ||
          normalized.includes("totalweight")
        );
      });

      if (totalWeightCalc && totalWeightCalc.acf_fc_layout === "output_field") {
        const val = evaluateFormula(totalWeightCalc.formula, resolvedInputs);
        return typeof val === "number" ? val : null;
      }

      console.log(totalWeightCalc, "totalWeightCalc");
    }

    return null;
  }, [groups, selected, length, calculation]);

  const setGroups = (g: SpecificationGroupItem[]) => {
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    _setGroups(g);
    setSelected(() => {
      const initial: SelectedMap = {};
      const labelsFromData = getAllLabels(g);

      labelsFromData.forEach((label) => {
        if (label.toLowerCase() === "grade") {
          const allowed = getAllowedValues(g, {}, label);
          if (allowed.length > 0) {
            initial[label] = allowed[0];
          }
        }
      });

      return initial;
    });
  };

  const setValue = useCallback(
    (label: string, value: string) => {
      setSelected((prev) =>
        pruneInvalidSelections(groups, { ...prev, [label]: value }),
      );
    },
    [groups],
  );

  const setValues = useCallback(
    (values: Record<string, string>) => {
      setSelected((prev) =>
        pruneInvalidSelections(groups, { ...prev, ...values }),
      );
    },
    [groups],
  );

  const clearValue = useCallback(
    (label: string) => {
      setSelected((prev) => {
        const next = { ...prev };
        delete next[label];
        return pruneInvalidSelections(groups, next);
      });
    },
    [groups],
  );

  const clearAll = useCallback(() => {
    setSelected(() => {
      const initial: SelectedMap = {};
      const labelsFromData = getAllLabels(groups);

      labelsFromData.forEach((label) => {
        if (label.toLowerCase() === "grade") {
          const allowed = getAllowedValues(groups, {}, label);
          if (allowed.length > 0) {
            initial[label] = allowed[0];
          }
        }
      });

      return initial;
    });
  }, [groups]);

  const value = useMemo(
    () => ({
      groups,
      selected,
      length,
      setLength,
      brand,
      setBrand,
      calculation,
      setCalculation,
      singlePieceWeight,
      weightPerMeter: getWeightPerMeter(groups, selected),
      labels,
      matrixAxes,
      setGroups,
      setValue,
      setValues,
      clearValue,
      clearAll,
    }),
    [
      groups,
      selected,
      labels,
      matrixAxes,
      length,
      brand,
      calculation,
      singlePieceWeight,
      setValue,
      setValues,
      clearValue,
      clearAll,
    ],
  );

  return (
    <ProductConfiguratorContext.Provider value={value}>
      {children}
    </ProductConfiguratorContext.Provider>
  );
};
