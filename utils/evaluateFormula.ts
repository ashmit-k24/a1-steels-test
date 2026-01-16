import { evaluate } from "mathjs";
import { normalizeFormula } from "./normalizeFormula";

export function evaluateFormula(
  formula: string,
  variables: Record<string, number | null>,
): number | null {
  // Create a clean scope by filtering out variables with null values
  const scope: Record<string, number> = {};
  Object.entries(variables).forEach(([key, value]) => {
    if (value !== null) {
      scope[key] = value;
    }
  });

  const expression = normalizeFormula(formula);

  try {
    // mathjs evaluate is safe and handles our variables as a scope object
    const result = evaluate(expression, scope);
    return Number.isFinite(result) ? result : null;
  } catch (error) {
    console.error("Formula evaluation error:", error);
    return null;
  }
}
