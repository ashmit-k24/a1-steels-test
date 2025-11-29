"use client";

import React, { useState } from "react";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { Trash2, X } from "lucide-react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";

export default function ListItem() {
  const { items, removeItem, clearItems } = useCalculatorList();

  // Track which item is being removed
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  if (!items.length) {
    return (
      <div className="text-center">
        <Image
          src={IMAGE_URLS.NO_IMAGE_FOUND}
          height={300}
          width={300}
          className="h-auto w-auto object-contain mx-auto"
          alt=""
        />
        <p className="text-sm text-gray-500">No items added yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-1">
        <h4 className="font-semibold text-base">Items list</h4>

        <button
          type="button"
          onClick={() => setPendingDeleteId("ALL")}
          className="text-sm text-red-500 underline cursor-pointer"
        >
          Clear all
        </button>
      </div>

      {/* Items Table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full border border-gray-100 rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-3  font-sans py-2 text-sm font-semibold text-black">
                Title
              </th>
              <th className="text-left px-3 font-sans py-2 text-sm font-semibold text-black">
                Details
              </th>
              <th className="text-left px-3 w-[70px] font-sans py-2 text-sm font-semibold text-black">
                Qty
              </th>
              <th className="text-left w-[110px] px-3 font-sans py-2 text-sm font-semibold text-black">
                Total Weight
              </th>
              <th className="px-3 font-sans py-2 text-sm font-semibold text-black text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="align-middle">
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-t border-[#e1e1e1] align-middle"
              >
                <td className="px-3 py-2 text-sm  w-[200px] font-medium text-gray-800">
                  {item.title}
                </td>

                <td className="px-3 flex py-2  text-xs text-gray-900">
                  {item.subtitle || "--"}
                </td>

                {/* <td className="px-3 py-1.5 text-xs text-gray-900">
                  {Array.isArray(item.subtitle) ? (
                    <ul className="space-y-1">
                      {item.subtitle.map((line: string, idx: number) => (
                        <li key={idx} className="leading-tight">
                           {line}
                        </li>
                      ))}
                    </ul>
                  ) : item.subtitle ? (
                    <ul className="space-y-1">
                      {item.subtitle.split(",").map((line, idx) => (
                        <li key={idx} className="leading-tight">
                           {line.trim()}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "--"
                  )}
                </td> */}

                <td className="px-3 py-2 text-sm">{item.quantity}</td>

                <td className="px-3 py-2 text-sm">
                  {item.totalWeightKg != null ? (
                    <span className="font-medium">
                      {item.totalWeightKg.toFixed(1)} kg
                    </span>
                  ) : (
                    "--"
                  )}
                </td>

                <td className="px-3 py-2 text-center">
                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(item.id)}
                    className="text-red-500 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 size={18} strokeWidth={1.25} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirmation popup */}
      {pendingDeleteId && (
        <>
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/30 z-40"></div>

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-sm p-5">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-lg">Confirm delete</h3>
                <button
                  onClick={() => setPendingDeleteId(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="text-sm text-gray-600 mb-5">
                {pendingDeleteId === "ALL"
                  ? "Are you sure you want to remove all items?"
                  : "Are you sure you want to remove this item?"}
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setPendingDeleteId(null)}
                  className="px-4 py-2 rounded-md border text-gray-600"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    if (pendingDeleteId === "ALL") {
                      clearItems();
                    } else {
                      removeItem(pendingDeleteId);
                    }
                    setPendingDeleteId(null);
                  }}
                  className="px-4 py-2 rounded-md bg-red-600 text-white"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
