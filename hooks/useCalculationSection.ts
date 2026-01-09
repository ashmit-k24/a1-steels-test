import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { resolveFieldLink } from "@/utils/resolveFieldLink";
import { evaluateFormula } from "@/utils/evaluateFormula";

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
  const { groups, selected } = useProductConfigurator();

  // Step 1: resolve input values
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

  // Step 2: map results
  return calculation.map((item) => {
    if (item.acf_fc_layout === "filter_name") {
      return {
        ...item,
        value: resolvedInputs[item.name] ?? null,
      };
    }

    // output_field
    const value = evaluateFormula(item.formula, resolvedInputs);

    return {
      ...item,
      value,
    };
  });
}
