import {
  SpecificationGroupItem,
  TwoValueSpec,
  SingleValueSpec,
} from "@/types/product";

/* -------------------------------------------------
   Types
------------------------------------------------- */
type SpecValue = TwoValueSpec | SingleValueSpec;
type SelectedMap = Record<string, string | undefined>;

/* -------------------------------------------------
   Normalize spec value → string key
------------------------------------------------- */
export function valueToKey(v: SpecValue): string {
  if (v.acf_fc_layout === "two_value") {
    // Standardize to "First × Second" with consistent spacing
    return `${v.first_value} × ${v.second_value}`;
  }
  return v.value;
}

/* -------------------------------------------------
   Helper: normalize string for comparison
------------------------------------------------- */
function normalizeKey(key: string): string {
  return key
    .toLowerCase()
    .replace(/×/g, "x") // Normalize multiplication symbol
    .replace(/\s+/g, ""); // Remove all whitespace
}

/* -------------------------------------------------
   Extract ALL filter labels (order preserved)
------------------------------------------------- */
export function getAllLabels(groups: SpecificationGroupItem[]): string[] {
  const labels: string[] = [];

  groups.forEach((g) => {
    g.filter.forEach((f) => {
      if (!labels.includes(f.label)) {
        labels.push(f.label);
      }
    });
  });

  return labels;
}

/* -------------------------------------------------
   Dependency-aware allowed values
------------------------------------------------- */
export function getAllowedValues(
  groups: SpecificationGroupItem[],
  selected: SelectedMap,
  targetLabel: string,
): string[] {
  const values = new Set<string>();

  groups.forEach((group) => {
    // Check if group is compatible with current selections
    const isCompatible = group.filter.every((f) => {
      if (f.label === targetLabel) return true;

      const sel = selected[f.label];
      // If nothing selected for this filter, it's compatible
      if (!sel) return true;

      // Check if ANY value in this filter matches the selection
      return f.values.some((v) => {
        const key = valueToKey(v);
        // Use normalized comparison
        return normalizeKey(key) === normalizeKey(sel);
      });
    });

    if (!isCompatible) return;

    const target = group.filter.find((f) => f.label === targetLabel);
    if (!target) return;

    target.values.forEach((v) => {
      values.add(valueToKey(v));
    });
  });

  return Array.from(values);
}

/* -------------------------------------------------
   Static availability map (matrix dots)
------------------------------------------------- */
export function buildAvailability(
  groups: SpecificationGroupItem[],
  verticalLabel: string,
  horizontalLabel: string,
): Set<string> {
  const availability = new Set<string>();

  groups.forEach((group) => {
    const vFilter = group.filter.find((f) => f.label === verticalLabel);
    const hFilter = group.filter.find((f) => f.label === horizontalLabel);

    if (!vFilter || !hFilter) return;

    vFilter.values.forEach((v) => {
      const vKey = valueToKey(v);

      hFilter.values.forEach((h) => {
        const hKey = valueToKey(h);
        availability.add(`${vKey}|${hKey}`);
      });
    });
  });

  return availability;
}

/* -------------------------------------------------
   Prune invalid selections
------------------------------------------------- */
export function pruneInvalidSelections(
  groups: SpecificationGroupItem[],
  selected: SelectedMap,
): SelectedMap {
  const next: SelectedMap = { ...selected };
  let changed = true;

  while (changed) {
    changed = false;

    Object.entries(next).forEach(([label, value]) => {
      if (!value) return;

      const allowed = getAllowedValues(groups, next, label);

      // Check existence using normalized comparison
      const exists = allowed.some(
        (a) => normalizeKey(a) === normalizeKey(value),
      );

      if (!exists) {
        delete next[label];
        changed = true;
      }
    });
  }

  return next;
}
export function getWeightPerMeter(
  groups: SpecificationGroupItem[],
  selected: Record<string, string | undefined>,
): number | null {
  // 1. Try "Thickness" first
  let targetValue = selected["Thickness"];

  // 2. Fallback: use first available filter value if Thickness is missing
  if (!targetValue && groups.length > 0 && groups[0].filter.length > 0) {
    const firstFilterLabel = groups[0].filter[0].label;
    targetValue = selected[firstFilterLabel];
  }

  if (!targetValue) return null;

  // Handle both "x" and "×"
  const normalizedValue = normalizeKey(targetValue);

  const group = groups.find((g) =>
    g.filter.every((f) => {
      const sel = selected[f.label];
      if (!sel) return true;
      return f.values.some(
        (v) => normalizeKey(valueToKey(v)) === normalizeKey(sel),
      );
    }),
  );

  if (!group?.weight) return null;

  const match = group.weight.find((w) => {
    const val = w.thickness.thickness_value;
    if (!val) return false;
    const normalizedWeightVal = val.toLowerCase().replace(/\s+/g, "");

    // Priority 1: Exact match
    if (normalizedWeightVal === normalizedValue) return true;

    // Priority 2: Fallback - if targetValue is "100mmx100mm" and weight val is "100mm"
    if (normalizedValue.includes("x")) {
      const firstPart = normalizedValue.split("x")[0];
      return normalizedWeightVal === firstPart;
    }

    return false;
  });

  if (!match?.thickness.weight) return null;

  const parsed = Number(match.thickness.weight);
  return Number.isFinite(parsed) ? parsed : null;
}

/* -------------------------------------------------
   Resolve weight for a matrix cell
------------------------------------------------- */
export function getWeightForMatrixCell(
  groups: SpecificationGroupItem[],
  selection: Record<string, string | undefined>,
): number | null {
  // 1. Try "Thickness" first
  let targetValue = selection["Thickness"];

  // 2. Fallback: use first available filter value if Thickness is missing
  if (!targetValue && groups.length > 0 && groups[0].filter.length > 0) {
    const firstFilterLabel = groups[0].filter[0].label;
    targetValue = selection[firstFilterLabel];
  }

  if (!targetValue) return null;

  // Handle both "x" and "×"
  const normalizedValue = targetValue
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/\s+/g, "");

  const group = groups.find((g) =>
    g.filter.every((f) => {
      const sel = selection[f.label];
      if (!sel) return true;
      return f.values.some((v) => valueToKey(v) === sel);
    }),
  );

  if (!group?.weight) return null;

  const match = group.weight.find((w) => {
    const val = w.thickness.thickness_value;
    if (!val) return false;
    const normalizedWeightVal = val.toLowerCase().replace(/\s+/g, "");

    // Priority 1: Exact match
    if (normalizedWeightVal === normalizedValue) return true;

    // Priority 2: Fallback - if targetValue is "100mmx100mm" and weight val is "100mm"
    if (normalizedValue.includes("x")) {
      const firstPart = normalizedValue.split("x")[0];
      return normalizedWeightVal === firstPart;
    }

    return false;
  });

  if (!match?.thickness.weight) return null;

  const parsed = Number(match.thickness.weight);
  return Number.isFinite(parsed) ? parsed : null;
}
