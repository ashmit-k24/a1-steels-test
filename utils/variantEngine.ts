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
    return `${v.first_value}x${v.second_value}`;
  }
  return v.value;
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

export function getAllowedValues(
  groups: SpecificationGroupItem[],
  selected: SelectedMap,
  targetLabel: string,
): string[] {
  const values = new Set<string>();

  groups.forEach((group) => {
    const isCompatible = group.filter.every((f) => {
      if (f.label === targetLabel) return true;

      const sel = selected[f.label];
      if (!sel) return true;

      return f.values.some((v) => valueToKey(v) === sel);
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
   Static availability map (NO selection dependency)
   Used ONLY for matrix dots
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
   Prune invalid selections (CRITICAL)
------------------------------------------------- */
export function pruneInvalidSelections(
  groups: SpecificationGroupItem[],
  selected: SelectedMap,
): SelectedMap {
  const next = { ...selected };
  let changed = true;

  while (changed) {
    changed = false;

    Object.entries(next).forEach(([label, value]) => {
      if (!value) return;

      const allowed = getAllowedValues(groups, next, label);

      if (!allowed.includes(value)) {
        delete next[label];
        changed = true;
      }
    });
  }

  return next;
}
