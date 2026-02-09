"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useProductContext } from "@/context/ProductContext";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Dialog, DialogTrigger } from "@/components/ui/dialog";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { AddedItemsModel } from "./AddedItemsModel";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { Trash2 } from "lucide-react";

interface CalculatorItemPayload {
  dimension?: string | number;
  thickness_mm?: string | number;
  length_mm?: string | number;
  length_m?: string | number;
}

const formatSize = (val: string | number): string => {
  return String(val).replace(
    /(\d+[a-zA-Z]*)\s*x\s*(\d+[a-zA-Z]*)/gi,
    "$1 x $2",
  );
};

interface DisplayItem {
  id: string;
  type: "product" | "calculator";
  title: string;
  image?: { url?: string; alt?: string; title?: string };
  brand?: string; // Brand name
  quantity: number;

  specs: Record<string, string | undefined>;
  dimensions: {
    size?: string;
    thickness?: string;
    length?: string;
  };
  singlePieceWeight?: number | null;
  totalWeight?: number | null;
  meta?: {
    stockNumber?: string;
    partId?: string;
    [key: string]: unknown;
  };
}

const AddedItems: React.FC = () => {
  const {
    products,
    removeProduct,
    clearAll: clearProducts,
    updateProduct,
  } = useProductContext();

  const {
    items: calculatorItems,
    removeItem: removeCalcItem,
    clearItems: clearCalcItems,
    addItem: addCalcItem,
  } = useCalculatorList();

  const [itemToDelete, setItemToDelete] = useState<DisplayItem | null>(null);
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);
  const [quotationOpen, setQuotationOpen] = useState(false);

  const clearAll = () => {
    clearProducts();
    clearCalcItems();
    setShowClearAllConfirm(false);
  };

  const unifiedList: DisplayItem[] = useMemo(() => {
    const list: DisplayItem[] = [];

    products.forEach((p) => {
      const specs = p.specs ? { ...p.specs } : {};

      if (specs["Size"]) specs["Size"] = formatSize(specs["Size"]);
      if (specs["Dimension"])
        specs["Dimension"] = formatSize(specs["Dimension"]);

      if (p.dimensions?.size && !specs["Size"] && !specs["Dimension"])
        specs["Size"] = formatSize(p.dimensions.size);
      if (p.dimensions?.thickness && !specs["Thickness"])
        specs["Thickness"] = p.dimensions.thickness;
      if (p.dimensions?.length && !specs["Length"])
        specs["Length"] = p.dimensions.length;

      if (Object.keys(specs).length === 0 && p.dimensions) {
        if (p.dimensions.size) specs["Size"] = formatSize(p.dimensions.size);
        if (p.dimensions.thickness) specs["Thickness"] = p.dimensions.thickness;
        if (p.dimensions.length) specs["Length"] = p.dimensions.length;
      }

      list.push({
        id: p.id,
        type: "product",
        title: p.title,
        image: p.image,
        brand: p.brand, // Include brand
        quantity: p.quantity,
        specs,
        dimensions: {
          size: p.dimensions?.size,
          thickness: p.dimensions?.thickness,
          length: p.dimensions?.length,
        },
        singlePieceWeight: p.singlePieceWeight,
        totalWeight: p.totalWeight,
        meta: p.meta || { stockNumber: "72-52-59", partId: "None" },
      });
    });

    // Map Calculator Items
    calculatorItems.forEach((c) => {
      const payload = c.payload as unknown as CalculatorItemPayload | undefined;

      const specs: Record<string, string> = {};
      if (payload?.dimension) specs["Size"] = formatSize(payload.dimension);
      if (payload?.thickness_mm)
        specs["Thickness"] = `${payload.thickness_mm} mm`;
      if (payload?.length_mm) specs["Length"] = `${payload.length_mm} mm`;
      else if (payload?.length_m) specs["Length"] = `${payload.length_m} m`;

      // Defaults
      specs["Grade"] = "S275JR";

      list.push({
        id: c.id,
        type: "calculator",
        title: c.title,
        image: { url: undefined, alt: c.title },
        quantity: c.quantity,
        specs,
        dimensions: {},
        singlePieceWeight: c.singleWeightKg,
        totalWeight: c.totalWeightKg,
        meta: { stockNumber: "-", partId: "None" },
      });
    });

    return list;
  }, [products, calculatorItems]);

  const hasItems = unifiedList.length > 0;

  // Handlers
  const handleIncrement = (item: DisplayItem) => {
    if (item.type === "product") {
      updateProduct(item.id, { quantity: item.quantity + 1 });
    } else {
      const original = calculatorItems.find((c) => c.id === item.id);
      if (original) {
        addCalcItem({ ...original, quantity: item.quantity + 1 });
      }
    }
  };

  const handleDecrement = (item: DisplayItem) => {
    if (item.quantity <= 1) {
      setItemToDelete(item);
      return;
    }

    if (item.type === "product") {
      updateProduct(item.id, { quantity: item.quantity - 1 });
    } else {
      const original = calculatorItems.find((c) => c.id === item.id);
      if (original) {
        addCalcItem({ ...original, quantity: item.quantity - 1 });
      }
    }
  };

  const executeRemove = () => {
    if (!itemToDelete) return;

    if (itemToDelete.type === "product") removeProduct(itemToDelete.id);
    else removeCalcItem(itemToDelete.id);

    setItemToDelete(null);
  };

  return (
    <section className="AddedItems py-10 bg-white">
      <div className="container">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="section-title-h2">Added Items</h2>

          {hasItems && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowClearAllConfirm(true)}
              className="text-xs cursor-pointer"
            >
              Clear all
            </Button>
          )}
        </div>

        {!hasItems ? (
          <p className="text-sm text-muted-foreground">
            No items added yet. Go to the products list and click{" "}
            <span className="font-medium">“Add To List”</span>.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {unifiedList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-2 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 relative"
              >
                {/* 1. Image Section */}
                <div className="w-[100px] h-[100px] bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {item.image?.url ? (
                    <Image
                      src={item.image.url}
                      alt={item.image.alt || item.title}
                      width={100}
                      height={100}
                      className="object-contain w-full h-full"
                    />
                  ) : (
                    <span className="text-[10px] text-gray-400">No Image</span>
                  )}
                </div>

                {/* 2. Content Section */}
                <div className="flex-1">
                  {/* Header: Badge & Title */}
                  <div className="flex flex-col gap-1 mb-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-gray-900">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-y-0 gap-x-8 max-w-4xl text-sm">
                    {/* Brand */}
                    {item.brand && (
                      <div className="flex gap-1">
                        <span className="font-semibold text-gray-800">
                          Brand:
                        </span>
                        <span className="text-gray-700">{item.brand}</span>
                      </div>
                    )}

                    {/* Other specs */}
                    {Object.entries(item.specs).map(([key, value]) => (
                      <div key={key} className="flex gap-1">
                        <span className="font-semibold text-gray-800">
                          {key}:
                        </span>
                        <span className="text-gray-700">{value || "-"}</span>
                      </div>
                    ))}

                    {/* Total Weight */}
                    {item.totalWeight != null && (
                      <div className="flex gap-1">
                        <span className="font-semibold text-gray-800">
                          Total Weight:
                        </span>
                        <span className="text-gray-700">
                          {item.totalWeight.toFixed(2)} kg
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex md:flex-col items-center justify-between md:justify-start gap-4 md:ml-auto mt-4 md:mt-0">
                  <button
                    className="text-gray-800 cursor-pointer hover:text-red-500 transition-colors md:self-end"
                    onClick={() => setItemToDelete(item)}
                  >
                    <Trash2 size={18} />
                  </button>

                  {/* Quantity Control */}
                  <div className="flex items-center gap-3 border border-gray-200 rounded-full px-1 py-1 bg-white">
                    <button
                      onClick={() => handleDecrement(item)}
                      className="w-8 h-8 cursor-pointer flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium transition-colors"
                    >
                      -
                    </button>
                    <span className="text-sm font-semibold min-w-[20px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleIncrement(item)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-theme cursor-pointer hover:bg-theme/80 text-white font-medium transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Clear All Confirmation Dialog */}
        <AlertDialog
          open={showClearAllConfirm}
          onOpenChange={setShowClearAllConfirm}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear list?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to remove all items from your list? This
                action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 hover:bg-red-700 font-medium"
                onClick={clearAll}
              >
                Yes, clear all
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Global Delete Confirmation Dialog */}
        <AlertDialog
          open={!!itemToDelete}
          onOpenChange={(open) => !open && setItemToDelete(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove Item?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to remove{" "}
                <span className="font-bold text-gray-900">
                  {itemToDelete?.title}
                </span>{" "}
                from your list?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 hover:bg-red-700"
                onClick={executeRemove}
              >
                Yes, Remove
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Quotation Button + Modal */}
        <div className="flex justify-end mt-8">
          <Dialog open={quotationOpen} onOpenChange={setQuotationOpen}>
            <DialogTrigger asChild>
              <ThemeButton
                disabled={!hasItems}
                className="cursor-pointer min-w-[200px]"
              >
                Request For Quotation
              </ThemeButton>
            </DialogTrigger>

            {/* Modal content in separate component */}
            <AddedItemsModel onClose={() => setQuotationOpen(false)} />
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default AddedItems;
