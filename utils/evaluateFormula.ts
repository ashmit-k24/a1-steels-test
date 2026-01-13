import { normalizeFormula } from "./normalizeFormula";

export function evaluateFormula(
  formula: string,
  variables: Record<string, number | null>,
): number | null {
  if (Object.values(variables).some((v) => v === null)) {
    return null;
  }

  let expression = normalizeFormula(formula);

  Object.entries(variables).forEach(([key, value]) => {
    const regex = new RegExp(`\\b${key}\\b`, "g");
    expression = expression.replace(regex, String(value));
  });

  try {
    const result = new Function(`return (${expression});`)();
    return Number.isFinite(result) ? result : null;
  } catch {
    return null;
  }
}
