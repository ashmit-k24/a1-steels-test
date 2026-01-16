import { evaluate } from "mathjs";
import { normalizeFormula } from "./normalizeFormula";

export function evaluateFormula(
  formula: string,
  variables: Record<string, number | null>,
): number | null {
  // Create a case-insensitive scope by adding both original and lowercase keys
  const scope: Record<string, number> = {};

  Object.entries(variables).forEach(([key, value]) => {
    if (value !== null) {
      // Add the original key
      scope[key] = value;
      // Also add lowercase version for case-insensitive matching
      scope[key.toLowerCase()] = value;
    }
  });

  // Normalize the formula (including converting to lowercase for variable names)
  let expression = normalizeFormula(formula);

  // Convert variable names in the formula to lowercase for matching
  expression = expression.replace(/[a-zA-Z_]\w*/g, (match) => {
    // Check if this word exists in our scope (case-insensitive)
    const lowerMatch = match.toLowerCase();
    if (scope[lowerMatch] !== undefined) {
      return lowerMatch;
    }
    return match; // Keep as-is if not found (could be a math function)
  });

  try {
    // mathjs evaluate is safe and handles our variables as a scope object
    const result = evaluate(expression, scope);
    return Number.isFinite(result) ? result : null;
  } catch (error) {
    console.error("Formula evaluation error:", error);
    return null;
  }
}
