import { ProductDetailsData } from "@/types/product";
import { ProductMatrixState } from "@/types/productMatrix";

export function buildMatrixFromGroupItems(
  data: ProductDetailsData,
): Omit<ProductMatrixState, "selected"> | null {
  const groups = data.acf?.specifications?.group_item;
  if (!Array.isArray(groups) || groups.length === 0) return null;

  const depthSet = new Set<string>();
  const thicknessSet = new Set<string>();
  const availability = new Set<string>();

  groups.forEach((group) => {
    const depthFilter = group.filter.find((f) =>
      f.label.toLowerCase().includes("depth"),
    );
    const thicknessFilter = group.filter.find((f) =>
      f.label.toLowerCase().includes("thickness"),
    );

    if (!depthFilter || !thicknessFilter) return;

    const depthValue = depthFilter.values[0];
    if (depthValue?.acf_fc_layout !== "two_value") return;

    const depthKey = `${depthValue.first_value}x${depthValue.second_value}`;
    depthSet.add(depthKey);

    thicknessFilter.values.forEach((t) => {
      if (t.acf_fc_layout !== "single_value") return;
      thicknessSet.add(t.value);
      availability.add(`${depthKey}|${t.value}`);
    });
  });

  return {
    vertical: {
      key: "depth_width",
      label: "Depth × Width",
      values: Array.from(depthSet),
    },
    horizontal: {
      key: "thickness",
      label: "Thickness",
      values: Array.from(thicknessSet),
    },
    availability,
  };
}
