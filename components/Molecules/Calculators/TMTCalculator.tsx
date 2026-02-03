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
  return Number.isFinite(n) && n !== 0 ? n.toFixed(2) : "";
}

function formatInt(n: number) {
  return n === 0 ? "" : Math.round(n).toString();
}

type CalcMode = "rods" | "bundles" | "weight";

interface RowState {
  rods: number;
  bundles: number;
  extraRods: number;
  weight: number;
  amount: number;
}

const TMTCalculator: React.FC = () => {
  const { addItem } = useCalculatorList();
  const [mode, setMode] = React.useState<CalcMode>("rods");
  const [rows, setRows] = React.useState<Record<number, RowState>>(
    Object.fromEntries(
      TMT_CONFIG.map((c) => [
        c.size,
        { rods: 0, bundles: 0, extraRods: 0, weight: 0, amount: 0 },
      ]),
    ),
  );

  const calculateRow = (
    size: number,
    field: keyof RowState,
    value: number,
    currentRows: Record<number, RowState>,
  ) => {
    const config = TMT_CONFIG.find((c) => c.size === size)!;
    const newRow = { ...currentRows[size] };
    const weightPerRod = config.avgWeightPerBundle / config.rodsPerBundle;

    if (field === "rods") {
      newRow.rods = value;
      newRow.bundles = Math.floor(value / config.rodsPerBundle);
      newRow.extraRods = value % config.rodsPerBundle;
      newRow.weight = value * weightPerRod;
      newRow.amount = newRow.weight * config.rate;
    } else if (field === "bundles" || field === "extraRods") {
      if (field === "bundles") newRow.bundles = value;
      else newRow.extraRods = value;
      newRow.rods = newRow.bundles * config.rodsPerBundle + newRow.extraRods;
      newRow.weight = newRow.rods * weightPerRod;
      newRow.amount = newRow.rods * weightPerRod * config.rate;
    } else if (field === "weight") {
      newRow.weight = value;
      newRow.rods = value / weightPerRod;
      newRow.bundles = Math.floor(newRow.rods / config.rodsPerBundle);
      newRow.extraRods = Math.round(newRow.rods % config.rodsPerBundle);
      newRow.amount = value * config.rate;
    }

    return { ...currentRows, [size]: newRow };
  };

  const totals = React.useMemo(() => {
    return Object.values(rows).reduce(
      (acc, row) => ({
        rods: acc.rods + row.rods,
        bundles: acc.bundles + row.bundles,
        extraRods: acc.extraRods + row.extraRods,
        weight: acc.weight + row.weight,
        amount: acc.amount + row.amount,
      }),
      { rods: 0, bundles: 0, extraRods: 0, weight: 0, amount: 0 },
    );
  }, [rows]);

  const gstAmount = totals.amount * (18 / 118);

  const handleAdd = () => {
    const activeRows = Object.entries(rows).filter(([, r]) => r.rods > 0);
    if (activeRows.length === 0) {
      toast.error("Please enter quantities first");
      return;
    }

    activeRows.forEach(([sizeStr, row]) => {
      const size = Number(sizeStr);
      const config = TMT_CONFIG.find((c) => c.size === size)!;
      const weightPerRod = config.avgWeightPerBundle / config.rodsPerBundle;

      addItem({
        calcType: "tmt-bars",
        title: `TMT Bar ${size}mm`,
        subtitle: `${Math.round(row.rods)} Rods`,
        quantity: Math.round(row.rods),
        singleWeightKg: weightPerRod,
        totalWeightKg: row.weight,
        payload: {
          size,
          rods: row.rods,
          bundles: row.bundles,
          extraRods: row.extraRods,
          weight: row.weight,
          amount: row.amount,
        },
      });
    });

    toast.success("Added to list");
  };

  return (
    <div
      className="TMTCalculator bg-[#0079560F] rounded-[30px] border border-[#D8D8D8] p-6 shadow-sm overflow-hidden"
      data-lenis-prevent
    >
      <p className="text-[20px] xl:text-[24px] font-medium mb-5">
        TMT Bars Calculator
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-[#00795620] text-[13px] rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-black">
              <th
                className="border border-[#00795640] p-3 text-center font-bold"
                rowSpan={2}
              >
                Size <br /> in mm
              </th>
              <th
                className="border border-[#00795640] p-2 text-center"
                colSpan={1}
              >
                <input
                  type="checkbox"
                  checked={mode === "rods"}
                  onChange={() => setMode("rods")}
                  className="w-4 h-4 accent-red-600"
                />
              </th>
              <th
                className="border border-[#00795640] p-2 text-center"
                colSpan={2}
              >
                <input
                  type="checkbox"
                  checked={mode === "bundles"}
                  onChange={() => setMode("bundles")}
                  className="w-4 h-4 accent-red-600"
                />
              </th>
              <th
                className="border border-[#00795640] p-2 text-center"
                colSpan={1}
              >
                <input
                  type="checkbox"
                  checked={mode === "weight"}
                  onChange={() => setMode("weight")}
                  className="w-4 h-4 accent-red-600"
                />
              </th>
              <th className="border border-[#00795640] p-2" colSpan={2}></th>
            </tr>
            <tr className="bg-gray-200 text-black">
              <th className="border border-[#00795640] p-3 text-center font-bold">
                No. of <br /> Rods
              </th>
              <th
                className="border border-[#00795640] p-3 text-center font-bold"
                colSpan={2}
              >
                No. of
                <div className="flex border-t border-[#ffffff40] mt-1">
                  <span className="flex-1 p-1">Bundles</span>
                  <span className="flex-1 p-1 border-l border-[#ffffff40]">
                    +Rods
                  </span>
                </div>
              </th>
              <th className="border border-[#00795640] p-3 text-center font-bold">
                Weight <br /> in Kgs
              </th>
              <th className="border border-[#00795640] p-3 text-center font-bold">
                Rate <br /> in Kgs (Rs)
              </th>
              <th className="border border-[#00795640] p-3 text-center font-bold">
                Total Amt. <br /> (Rs)
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {TMT_CONFIG.map((cfg, idx) => (
              <tr
                key={cfg.size}
                className={idx % 2 === 0 ? "bg-white" : "bg-[#00795605]"}
              >
                <td className="border border-gray-200 p-2 text-center font-bold text-lg text-[#007956]">
                  {cfg.size}
                </td>
                <td className="border border-gray-200 p-1">
                  <input
                    type="number"
                    value={formatInt(rows[cfg.size].rods)}
                    onChange={(e) =>
                      setRows((prev) =>
                        calculateRow(
                          cfg.size,
                          "rods",
                          Number(e.target.value),
                          prev,
                        ),
                      )
                    }
                    readOnly={mode !== "rods"}
                    className={`w-full text-center outline-none py-1.5 transition-all ${
                      mode === "rods"
                        ? "bg-[#00795610] border border-[#00795620] rounded"
                        : "bg-transparent"
                    }`}
                  />
                </td>
                <td className="border border-gray-200 p-1">
                  <input
                    type="number"
                    value={formatInt(rows[cfg.size].bundles)}
                    onChange={(e) =>
                      setRows((prev) =>
                        calculateRow(
                          cfg.size,
                          "bundles",
                          Number(e.target.value),
                          prev,
                        ),
                      )
                    }
                    readOnly={mode !== "bundles"}
                    className={`w-full text-center outline-none py-1.5 transition-all ${
                      mode === "bundles"
                        ? "bg-[#00795610] border border-[#00795620] rounded"
                        : "bg-transparent"
                    }`}
                  />
                </td>
                <td className="border border-gray-200 p-1">
                  <input
                    type="number"
                    value={formatInt(rows[cfg.size].extraRods)}
                    onChange={(e) =>
                      setRows((prev) =>
                        calculateRow(
                          cfg.size,
                          "extraRods",
                          Number(e.target.value),
                          prev,
                        ),
                      )
                    }
                    readOnly={mode !== "bundles"}
                    className={`w-full text-center outline-none py-1.5 transition-all ${
                      mode === "bundles"
                        ? "bg-[#00795610] border border-[#00795620] rounded"
                        : "bg-transparent"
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
                          Number(e.target.value),
                          prev,
                        ),
                      )
                    }
                    readOnly={mode !== "weight"}
                    className={`w-full text-center outline-none py-1.5 transition-all ${
                      mode === "weight"
                        ? "bg-[#00795610] border border-[#00795620] rounded"
                        : "bg-transparent"
                    }`}
                  />
                </td>
                <td className="border border-gray-200 p-2 text-center font-medium">
                  {cfg.rate}
                </td>
                <td className="border border-gray-200 p-2 text-right font-medium">
                  {formatInt(rows[cfg.size].amount)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-white font-bold text-[#007956]">
            <tr className="border-t-2 border-[#007956]">
              <td className="border border-gray-200 p-2"></td>
              <td className="border border-gray-200 p-2 text-center">
                {formatInt(totals.rods)} <br /> Rods
              </td>
              <td className="border border-gray-200 p-2 text-center">
                {formatInt(totals.bundles)} <br /> Bundles
              </td>
              <td className="border border-gray-200 p-2 text-center">
                {formatInt(totals.extraRods)} <br /> Rods
              </td>
              <td className="border border-gray-200 p-2 text-center">
                {formatInt(totals.weight)} <br /> Kgs
              </td>
              <td className="border border-gray-200 p-2" colSpan={2}></td>
            </tr>
            <tr className="bg-white">
              <td
                className="p-3 border border-gray-200 text-center"
                colSpan={2}
              >
                Incl of GST (18%)
              </td>
              <td className="p-3 border border-gray-200 text-right" colSpan={3}>
                {formatInt(gstAmount)}
              </td>
              <td className="p-3 border border-gray-200 text-center">
                Total (Rs.)
              </td>
              <td className="p-3 border border-gray-200 text-right text-3xl font-black text-[#007956]">
                {Math.round(totals.amount).toLocaleString()}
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
