import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { resolveFieldLink } from "@/utils/resolveFieldLink";
import { evaluateFormula } from "@/utils/evaluateFormula";
import { getWeightPerMeter } from "@/utils/variantEngine";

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

export function useCalculationSection(calculation: CalculationItem[]) {
  const { groups, selected, length } = useProductConfigurator();

  if (!Array.isArray(calculation)) return [];

  /* -------------------------------------------------
     STEP 1: resolve base inputs
  ------------------------------------------------- */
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

  /* -------------------------------------------------
     STEP 2: inject derived & UI values
  ------------------------------------------------- */
  resolvedInputs["WeightPerMeter"] = getWeightPerMeter(groups, selected);
  resolvedInputs["Length"] = length; // ✅ numeric (6 or 12)

  /* -------------------------------------------------
     STEP 3: compute outputs
  ------------------------------------------------- */
  return calculation.map((item) => {
    if (item.acf_fc_layout === "filter_name") {
      return {
        ...item,
        value: resolvedInputs[item.name] ?? null,
      };
    }

    const value = evaluateFormula(item.formula, resolvedInputs);

    return {
      ...item,
      value,
    };
  });
}
