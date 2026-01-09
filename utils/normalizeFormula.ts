export function normalizeFormula(formula: string): string {
  return (
    formula
      // remove commas from numbers: 1,000,000 → 1000000
      .replace(/,/g, "")

      // normalize multiplication & division symbols
      .replace(/×/g, "*")
      .replace(/÷/g, "/")

      // normalize unicode minus (− – —) → -
      .replace(/[−–—]/g, "-")

      // convert square brackets to parentheses
      .replace(/\[/g, "(")
      .replace(/\]/g, ")")

      // normalize whitespace
      .replace(/\s+/g, " ")
      .trim()
  );
}
