"use client";

import { useState } from "react";
import {
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import {
  buildAvailability,
  getAllLabels,
  getAllowedValues,
  getWeightForMatrixCell,
} from "@/utils/variantEngine";

export const ProductsMatrixModal = () => {
  const { groups, selected, setValue } = useProductConfigurator();

  const [hoverRow, setHoverRow] = useState<string | null>(null);
  const [hoverCol, setHoverCol] = useState<string | null>(null);

  if (!groups.length) return null;

  const labels = getAllLabels(groups);
  if (labels.length < 2) return null;

  const verticalLabel = labels[0];
  const horizontalLabel = labels[1];

  const rows = getAllowedValues(groups, {}, verticalLabel);
  const cols = getAllowedValues(groups, {}, horizontalLabel);

  if (!rows.length || !cols.length) return null;

  const availability = buildAvailability(
    groups,
    verticalLabel,
    horizontalLabel,
  );

  return (
    <DialogContent className="p-0 overflow-hidden max-w-7xl sm:max-w-[48%]">
      <DialogHeader className="px-6 pt-6 gap-0 !pb-0">
        <DialogTitle className="text-lg font-semibold">
          Full Products Matrix
        </DialogTitle>
        <p>
          Click on the tick icon to see available lengths and add items to your
          list.
        </p>
      </DialogHeader>

      <div className="px-6 pb-6">
        <div className="rounded-2xl border border-gray-300 overflow-hidden">
          <table className="w-full border-collapse">
            {/* ================= THEAD ================= */}
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-[10px] text-left font-medium border-b border-gray-300">
                  {verticalLabel}
                </th>
                <th
                  colSpan={cols.length}
                  className="px-4 py-2 text-[10px] text-center font-medium border-b border-gray-300"
                >
                  {horizontalLabel}
                </th>
              </tr>

              <tr>
                <th className="px-1 py-2 border-r border-gray-300" />
                {cols.map((c) => (
                  <th
                    key={c}
                    className={`
                      px-2 py-1 text-[11px] font-medium border-r last:border-r-0
                      border-gray-300
                      ${hoverCol === c ? "bg-gray-100" : ""}
                    `}
                  >
                    {c.replace("x", " × ")}
                  </th>
                ))}
              </tr>
            </thead>

            {/* ================= TBODY ================= */}
            <tbody>
              {rows.map((r) => (
                <tr key={r}>
                  <td
                    className={`
                      pl-3 py-1 text-[10px] border border-gray-300
                      ${hoverRow === r ? "bg-gray-100 border-r-transparent" : "bg-white"}
                    `}
                  >
                    {r.replace("x", " × ")}
                  </td>

                  {cols.map((c) => {
                    const isAvailable = availability.has(`${r}|${c}`);
                    const isSelected =
                      selected[verticalLabel] === r &&
                      selected[horizontalLabel] === c;

                    const isHoverBand = hoverRow === r || hoverCol === c;

                    if (!isAvailable) {
                      return (
                        <td
                          key={c}
                          className={`
                            text-center border border-gray-300 text-gray-400
                            ${isHoverBand ? "bg-gray-200" : "bg-gray-50"}
                          `}
                        >
                          –
                        </td>
                      );
                    }

                    const weight = getWeightForMatrixCell(groups, {
                      ...selected,
                      [verticalLabel]: r,
                      [horizontalLabel]: c,
                    });

                    return (
                      <DialogClose asChild key={c}>
                        <td
                          onMouseEnter={() => {
                            setHoverRow(r);
                            setHoverCol(c);
                          }}
                          onMouseLeave={() => {
                            setHoverRow(null);
                            setHoverCol(null);
                          }}
                          onClick={() => {
                            setValue(verticalLabel, r);
                            setValue(horizontalLabel, c);
                          }}
                          className={`
                            relative
                            group
                            text-center
                            border
                            border-gray-300
                            cursor-pointer
                            select-none
                            transition
                            ${
                              isSelected
                                ? "bg-[#791416] text-white"
                                : isHoverBand
                                  ? "bg-gray-200 text-green-700"
                                  : "bg-white hover:bg-[#b62729] text-green-700 hover:text-white"
                            }
                          `}
                        >
                          ✓
                          {weight != null && (
                            <span
                              className="
                                pointer-events-none
                                absolute
                                bottom-full
                                left-1/2
                                -translate-x-1/2
                                mb-1
                                whitespace-nowrap
                                rounded
                                bg-black
                                px-1
                                py-1
                                text-[11px]
                                text-white
                                opacity-0
                                transition
                                group-hover:opacity-100
                                z-50
                              "
                            >
                              {weight.toFixed(2)} kg / m
                            </span>
                          )}
                        </td>
                      </DialogClose>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DialogContent>
  );
};
