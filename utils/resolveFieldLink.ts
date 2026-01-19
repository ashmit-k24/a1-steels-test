import { SpecificationGroupItem } from "@/types/product";

/**
 * fieldLink example:
 * "Depth X Width.first_value"
 * "Depth X Width.second_value"
 * "Thickness.value"
 */
export function resolveFieldLink(
  groups: SpecificationGroupItem[],
  selected: Record<string, string | undefined>,
  fieldLink: string,
): number | null {
  const [filterLabel, property] = fieldLink.split(".");

  if (!selected[filterLabel]) {
    return null;
  }
  // Step 1: find group that matches ALL selected filters
  const activeGroup = groups.find((group) =>
    Object.entries(selected).every(([label, selectedValue]) => {
      if (!selectedValue) return false;

      const filter = group.filter.find((f) => f.label === label);
      if (!filter) return false;

      return filter.values.some((v) => {
        // Strip spaces for robust matching
        const cleanSelected = selectedValue.replace(/\s+/g, "");

        if (v.acf_fc_layout === "two_value") {
          // Both v.first_value and v.second_value are matched against a single selectedValue string
          // e.g., "100mm x 100mm" or "100mmx100mm"
          const cleanValue = `${v.first_value}x${v.second_value}`
            .replace(/\s+/g, "")
            .toLowerCase();
          const cleanSelected = selectedValue.replace(/\s+/g, "").toLowerCase();

          return cleanValue === cleanSelected;
        }
        if (v.acf_fc_layout === "single_value") {
          const cleanValue = v.value.replace(/\s+/g, "");
          return cleanValue === cleanSelected;
        }
        return false;
      });
    }),
  );

  if (!activeGroup) return null;

  const targetFilter = activeGroup.filter.find((f) => f.label === filterLabel);
  if (!targetFilter) return null;

  /* ------------------------------------------------
       🔥 IMPORTANT FIX IS HERE
    ------------------------------------------------- */

  let raw: string | undefined;

  // Case 1: two_value → read from group
  if (targetFilter.values[0]?.acf_fc_layout === "two_value") {
    const v = targetFilter.values[0];
    raw =
      property === "first_value"
        ? v.first_value
        : property === "second_value"
          ? v.second_value
          : undefined;
  }

  // Case 2: single_value → ALWAYS use selected value
  if (targetFilter.values[0]?.acf_fc_layout === "single_value") {
    raw = selected[filterLabel];
  }

  if (!raw) return null;

  // Extract number: "5mm" → 5
  const num = Number(raw.replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : null;
}
