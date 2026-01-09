"use client";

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
} from "@/utils/variantEngine";

export const ProductsMatrixModal = () => {
  const { groups, selected, setValue } = useProductConfigurator();

  if (!groups.length) return null;

  /* -------- matrix axes (dynamic, first two) -------- */
  const labels = getAllLabels(groups);
  if (labels.length < 2) return null;

  const verticalLabel = labels[0];
  const horizontalLabel = labels[1];

  /* -------- rows & columns (full universe) -------- */
  const rows = getAllowedValues(groups, {}, verticalLabel);
  const cols = getAllowedValues(groups, {}, horizontalLabel);

  if (!rows.length || !cols.length) return null;

  /* -------- availability -------- */
  const availability = buildAvailability(
    groups,
    verticalLabel,
    horizontalLabel,
  );

  return (
    <DialogContent className="max-w-7xl p-0 overflow-hidden sm:max-w-5xl">
      <DialogHeader className="px-6 pt-6 pb-4">
        <DialogTitle className="text-lg font-semibold">
          Full Products Matrix
        </DialogTitle>
        <p>
          Click on the tick icon to see available lengths and add items to your
          list.
        </p>
      </DialogHeader>

      <div className="px-6 pb-6 overflow-x-auto">
        <div className="rounded-2xl border border-gray-300 overflow-hidden">
          <table className="w-full border-collapse">
            {/* ================= THEAD ================= */}
            <thead className="bg-gray-100">
              {/* Top title row */}
              <tr>
                <th className="px-4 py-2 text-[14px] text-left font-medium border-b border-gray-300">
                  {verticalLabel}
                </th>
                <th
                  colSpan={cols.length}
                  className="px-4 py-2 text-[14px] text-center font-medium border-b border-gray-300"
                >
                  {horizontalLabel}
                </th>
              </tr>

              {/* Column headers */}
              <tr>
                <th className="px-2 py-2 border-r border-gray-300" />
                {cols.map((c) => (
                  <th
                    key={c}
                    className="px-3 py-2 text-center text-sm font-medium border-r last:border-r-0 border-gray-300"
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
                  {/* Row header */}
                  <td className="pl-3 py-1 font-medium border border-gray-300 bg-white">
                    {r.replace("x", " × ")}
                  </td>

                  {cols.map((c) => {
                    const key = `${r}|${c}`;
                    const isAvailable = availability.has(key);
                    const isSelected =
                      selected[verticalLabel] === r &&
                      selected[horizontalLabel] === c;

                    if (!isAvailable) {
                      return (
                        <td
                          key={c}
                          className="px-2 py-2 text-center border border-gray-300 bg-gray-100 text-gray-400"
                        >
                          –
                        </td>
                      );
                    }

                    return (
                      <DialogClose asChild key={c}>
                        <td
                          onClick={() => {
                            setValue(verticalLabel, r);
                            setValue(horizontalLabel, c);
                          }}
                          className={`
          px-2
          py-2
          text-center
          border
          border-gray-300
          cursor-pointer
          select-none
          transition
          ${
            isSelected
              ? "bg-[#791416] text-white"
              : "bg-white hover:bg-[#b62729] text-green-700 hover:text-white"
          }
        `}
                        >
                          ✓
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
