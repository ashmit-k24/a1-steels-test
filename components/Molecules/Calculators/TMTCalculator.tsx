"use client";

import React from "react";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { toast } from "sonner";

/* =========================
   TYPES & DATA
========================= */
const TMT_CONFIG = [
  { size: 8, rodsPerBundle: 10, avgWeightPerBundle: 45.2, rate: 69.62 },
  { size: 10, rodsPerBundle: 7, avgWeightPerBundle: 48.9, rate: 69.62 },
  { size: 12, rodsPerBundle: 5, avgWeightPerBundle: 51.0, rate: 69.62 },
  { size: 16, rodsPerBundle: 3, avgWeightPerBundle: 55.0, rate: 69.62 },
  { size: 20, rodsPerBundle: 2, avgWeightPerBundle: 58.3, rate: 69.62 },
  { size: 25, rodsPerBundle: 1, avgWeightPerBundle: 45.5, rate: 69.62 },
  { size: 32, rodsPerBundle: 1, avgWeightPerBundle: 75.3, rate: 69.62 },
  { size: 7, rodsPerBundle: 13, avgWeightPerBundle: 46.5, rate: 69.62 },
];

function formatVal(n: number) {
  return n === 0 ? "" : n.toString();
}

function formatInt(n: number) {
  return n === 0 ? "" : Math.round(n).toString();
}

interface RowState {
  rods: number;
  weight: number;
  amount: number;
}

const TMTCalculator: React.FC = () => {
  const { addItem } = useCalculatorList();
  const [rows, setRows] = React.useState<Record<number, RowState>>(
    Object.fromEntries(
      TMT_CONFIG.map((c) => [c.size, { rods: 0, weight: 0, amount: 0 }]),
    ),
  );
  const [rodsEnabled, setRodsEnabled] = React.useState(true);
  const [weightEnabled, setWeightEnabled] = React.useState(false);

  const calculateRow = (
    size: number,
    field: "rods" | "weight",
    value: number,
    currentRows: Record<number, RowState>,
  ) => {
    const config = TMT_CONFIG.find((c) => c.size === size)!;
    const newRow = { ...currentRows[size] };
    const weightPerRod = config.avgWeightPerBundle / config.rodsPerBundle;

    if (field === "rods") {
      newRow.rods = value;
      newRow.weight = Number((value * weightPerRod).toFixed(2));
    } else {
      newRow.weight = value;
      newRow.rods = Math.round(value / weightPerRod);
    }

    newRow.amount = newRow.weight * config.rate;

    return { ...currentRows, [size]: newRow };
  };

  const totals = React.useMemo(() => {
    return Object.values(rows).reduce(
      (acc, row) => ({
        rods: acc.rods + row.rods,
        weight: acc.weight + row.weight,
        amount: acc.amount + row.amount,
      }),
      { rods: 0, weight: 0, amount: 0 },
    );
  }, [rows]);

  const gstAmount = totals.amount * (18 / 118);

  const handleAdd = () => {
    const activeRows = Object.entries(rows).filter(([, r]) => r.weight > 0);
    if (activeRows.length === 0) {
      toast.error("Please enter quantities first");
      return;
    }

    activeRows.forEach(([sizeStr, row]) => {
      const size = Number(sizeStr);

      addItem({
        calcType: "tmt-bars",
        title: `TMT Bar ${size}mm`,
        subtitle: `${row.weight.toFixed(2)} Kgs`,
        quantity: 1,
        singleWeightKg: row.weight,
        totalWeightKg: row.weight,
        payload: {
          size,
          weight: row.weight,
          amount: row.amount,
        },
      });
    });

    toast.success("Added to list");
  };

  return (
    <div
      className="TMTCalculator bg-theme/5 rounded-[30px] border border-[#D8D8D8] p-6 shadow-sm overflow-hidden"
      data-lenis-prevent
    >
      <p className="text-[20px] xl:text-[24px] font-medium mb-5">
        TMT Bars Calculator
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-theme/40 text-[13px] rounded-lg">
          <thead>
            <tr className="bg-gray-200/60 text-black">
              <th className="border border-theme/40 p-3 text-center font-bold">
                Size <br /> in mm
              </th>
              <th className="border border-theme/40 p-3 text-center font-bold">
                <div className="flex flex-col items-center gap-2">
                  <span className="leading-tight">
                    No. of <br /> Rods
                  </span>
                  <input
                    type="checkbox"
                    checked={rodsEnabled}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setRodsEnabled(true);
                        setWeightEnabled(false);
                      } else {
                        setRodsEnabled(false);
                        setWeightEnabled(true);
                      }
                    }}
                    className="w-4 h-4 cursor-pointer accent-theme"
                    title="Enable No. of Rods input"
                  />
                </div>
              </th>
              <th className="border border-theme/40 p-3 text-center font-bold">
                <div className="flex flex-col items-center gap-2">
                  <span className="leading-tight">
                    Weight <br /> in Kgs
                  </span>
                  <input
                    type="checkbox"
                    checked={weightEnabled}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setWeightEnabled(true);
                        setRodsEnabled(false);
                      } else {
                        setWeightEnabled(false);
                        setRodsEnabled(true);
                      }
                    }}
                    className="w-4 h-4 cursor-pointer accent-theme"
                    title="Enable Weight input"
                  />
                </div>
              </th>
              <th className="border border-theme/40 p-3 text-center font-bold">
                Rate <br /> in Kgs (Rs)
              </th>
              <th className="border border-theme/40 p-3 text-center font-bold">
                Total Amt. <br /> (Rs)
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {TMT_CONFIG.map((cfg, idx) => (
              <tr
                key={cfg.size}
                className={idx % 2 === 0 ? "bg-white" : "bg-theme/5"}
              >
                <td className="border border-gray-200 p-2 text-center font-bold text-lg text-theme">
                  {cfg.size}
                </td>
                <td className="border border-gray-200 p-1">
                  <input
                    type="number"
                    value={formatVal(rows[cfg.size].rods)}
                    onChange={(e) =>
                      setRows((prev) =>
                        calculateRow(
                          cfg.size,
                          "rods",
                          parseFloat(e.target.value) || 0,
                          prev,
                        ),
                      )
                    }
                    disabled={!rodsEnabled}
                    step="any"
                    className={`w-full text-center outline-none py-1.5 transition-all rounded ${
                      rodsEnabled
                        ? "bg-theme/5 border border-theme/20"
                        : "bg-gray-50 border border-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  />
                </td>
                <td className="border border-gray-200 p-1">
                  <input
                    type="number"
                    value={formatVal(rows[cfg.size].weight)}
                    onChange={(e) =>
                      setRows((prev) =>
                        calculateRow(
                          cfg.size,
                          "weight",
                          parseFloat(e.target.value) || 0,
                          prev,
                        ),
                      )
                    }
                    disabled={!weightEnabled}
                    step="any"
                    className={`w-full text-center outline-none py-1.5 transition-all rounded font-medium ${
                      weightEnabled
                        ? "bg-theme/10 border border-theme/20"
                        : "bg-gray-50 border border-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  />
                </td>
                <td className="border border-gray-200 p-2 text-center font-medium">
                  {rows[cfg.size].weight > 0 ? cfg.rate : ""}
                </td>
                <td className="border border-gray-200 p-2 text-right font-medium">
                  {rows[cfg.size].weight > 0
                    ? formatInt(rows[cfg.size].amount)
                    : ""}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-white font-bold text-theme">
            <tr className="border-t-2 border-theme/40">
              <td className="border border-theme/40 p-2"></td>
              <td className="border border-theme/40 p-2 text-center text-theme font-bold">
                {totals.rods > 0 ? (
                  <>
                    {Math.round(totals.rods)} <br /> Rods
                  </>
                ) : (
                  ""
                )}
              </td>
              <td className="border border-theme/40 p-2 text-center text-theme font-bold">
                {totals.weight > 0 ? (
                  <>
                    {totals.weight.toFixed(2)} <br /> Kgs
                  </>
                ) : (
                  ""
                )}
              </td>
              <td className="border border-theme/40 p-2 text-right" colSpan={2}>
                {totals.weight > 0 && (
                  <div className="flex items-center justify-end gap-3">
                    <span className="text-gray-500 text-[11px] font-normal italic">
                      Incl. of GST (18%):
                    </span>
                    <span className="bg-gray-100 px-3 py-1 border border-gray-300 rounded text-black font-bold">
                      {Math.round(gstAmount).toLocaleString()}
                    </span>
                  </div>
                )}
              </td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-theme/40 text-right" colSpan={4}>
                Total Payable (Rs.)
              </td>
              <td className="p-3 border border-theme/40 text-right text-3xl font-black text-theme">
                {totals.weight > 0
                  ? Math.round(totals.amount).toLocaleString()
                  : ""}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="flex justify-center mt-8">
        <ThemeButton
          onClick={handleAdd}
          className="px-12 py-3 text-lg !rounded-full"
        >
          Add To List
        </ThemeButton>
      </div>
    </div>
  );
};

export default TMTCalculator;
