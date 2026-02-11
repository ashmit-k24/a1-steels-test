"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { DialogContent, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useProductContext } from "@/context/ProductContext";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { useQuotationRequest } from "@/providers/useQuotationRequest";
import { quotationSchema } from "@/validations/quotationSchema";
import { useFormik } from "formik";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import React, { useMemo } from "react";
import { toast } from "sonner";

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
  specs: Record<string, string | undefined>;
  dimensions: {
    size?: string;
    thickness?: string;
    length?: string;
  };
  quantity: number;
  brand?: string;
  singlePieceWeight?: number | null;
  totalWeight?: number | null;
}

interface AddedItemsModelProps {
  onClose: () => void;
}

export const AddedItemsModel: React.FC<AddedItemsModelProps> = ({
  onClose,
}) => {
  const { products, clearAll: clearProducts } = useProductContext();
  const { items: calculatorItems, clearItems: clearCalcItems } =
    useCalculatorList();
  const { mutate, isPending } = useQuotationRequest();

  const formik = useFormik({
    initialValues: {
      fullName: "",
      zipCode: "",
      phone: "",
    },
    validationSchema: quotationSchema,
    onSubmit: (values, { resetForm }) => {
      if (unifiedList.length === 0) {
        toast.error("Please add at least one item to submit a request");
        return;
      }

      mutate(
        {
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          zipCode: values.zipCode.trim(),
          items: unifiedList.map((item) => ({
            title: item.title,
            specs: item.specs,
            brand: item.brand,
            quantity: item.quantity,
            totalWeight: item.totalWeight,
          })),
        },
        {
          onSuccess: () => {
            toast.success(
              "Quotation request submitted successfully! You can add more items anytime.",
            );
            resetForm();
            clearProducts();
            clearCalcItems();
            onClose();
          },
          onError: (error) => {
            toast.error(
              error.message || "Failed to submit request. Please try again.",
            );
          },
        },
      );
    },
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9\+\-\(\)\s]/g, "");
    formik.setFieldValue("phone", cleaned);
  };

  const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^a-zA-Z0-9\s\-]/g, "");
    formik.setFieldValue("zipCode", cleaned);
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
        brand: p.brand,
        quantity: p.quantity,
        specs,
        dimensions: {
          size: p.dimensions?.size ? formatSize(p.dimensions.size) : undefined,
          thickness: p.dimensions?.thickness,
          length: p.dimensions?.length,
        },
        singlePieceWeight: p.singlePieceWeight,
        totalWeight: p.totalWeight,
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
      });
    });

    return list;
  }, [products, calculatorItems]);

  const totalItems = unifiedList.reduce(
    (sum, item) => sum + (item.quantity ?? 1),
    0,
  );

  return (
    <DialogContent className="!max-w-4xl w-full">
      <form onSubmit={formik.handleSubmit}>
        <div className="flex gap-4">
          {/* LEFT SIDE TEXT */}
          <div className="w-6/12 pr-4">
            <h3 className="text-[32px] leading-[1.2] font-medium text-black ">
              Request For Quotation
            </h3>
            <p>
              Review your selected items before submitting your quotation
              request.
            </p>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="w-5/12 ml-auto space-y-3 pr-2">
            {/* Full Name */}
            <div className="flex gap-4 items-start">
              <div className="w-6/12 text-right pt-2">
                <label className="text-sm font-medium text-black">
                  Full Name <span className="text-red-500">*</span>
                </label>
              </div>
              <div className="w-6/12">
                <Input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  className="bg-white"
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={isPending}
                />
                {formik.touched.fullName && formik.errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">
                    {formik.errors.fullName}
                  </p>
                )}
              </div>
            </div>

            {/* ZIP Code */}
            <div className="flex gap-4 items-start">
              <div className="w-6/12 text-right pt-2">
                <label className="text-sm font-medium text-black">
                  ZIP Code <span className="text-red-500">*</span>
                </label>
              </div>
              <div className="w-6/12">
                <Input
                  type="text"
                  name="zipCode"
                  placeholder="Enter your ZIP Code"
                  className="bg-white"
                  value={formik.values.zipCode}
                  onChange={handleZipCodeChange}
                  onBlur={formik.handleBlur}
                  disabled={isPending}
                />
                {formik.touched.zipCode && formik.errors.zipCode && (
                  <p className="text-red-500 text-xs mt-1">
                    {formik.errors.zipCode}
                  </p>
                )}
              </div>
            </div>

            {/* Phone Number */}
            <div className="flex gap-4 items-start">
              <div className="w-6/12 text-right pt-2">
                <label className="text-sm font-medium text-black">
                  Phone Number <span className="text-red-500">*</span>
                </label>
              </div>
              <div className="w-6/12">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  className="bg-white"
                  value={formik.values.phone}
                  onChange={handlePhoneChange}
                  onBlur={formik.handleBlur}
                  disabled={isPending}
                  inputMode="numeric"
                />
                {formik.touched.phone && formik.errors.phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {formik.errors.phone}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Items List */}
        <div className="mt-4 rounded-xl bg-white border border-gray-100 max-h-[400px] overflow-y-auto">
          {unifiedList.length === 0 ? (
            <div className="p-6 text-sm text-muted-foreground text-center">
              No items selected.
            </div>
          ) : (
            <div className="flex flex-col">
              {unifiedList.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-2 border-b border-gray-100 last:border-0"
                >
                  {/* Image */}
                  <div className="h-12 w-12 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center border border-gray-100">
                    {item.image?.url ? (
                      <Image
                        src={item.image.url}
                        alt={item.image.alt || item.title || "Product"}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-[10px] text-gray-400">
                        No Image
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 truncate pr-4">
                      {item.title}
                    </h4>

                    {/* Specs */}
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-xs text-gray-600">
                      {/* Brand */}
                      {item.brand && (
                        <div>
                          <span className="font-semibold text-gray-700">
                            Brand:
                          </span>{" "}
                          {item.brand}
                        </div>
                      )}

                      {/* Other specs */}
                      {Object.entries(item.specs).map(([key, value]) =>
                        value ? (
                          <div key={key}>
                            <span className="font-semibold text-gray-700">
                              {key}:
                            </span>{" "}
                            {value}
                          </div>
                        ) : null,
                      )}
                    </div>

                    {/* Total Weight Display */}
                    {item.totalWeight != null && (
                      <div className="mt-1 text-xs text-gray-700 font-normal">
                        <span className="font-semibold text-xs text-gray-600">
                          Total Weight:
                        </span>{" "}
                        {item.totalWeight.toFixed(2)} kg
                      </div>
                    )}
                  </div>

                  {/* Quantity */}
                  <div className="flex flex-col items-end justify-start pl-2">
                    <div className="text-sm font-medium text-gray-900 bg-gray-50 px-3 py-1 rounded-md border border-gray-100 whitespace-nowrap">
                      Qty: {item.quantity ?? 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="mt-4 text-xs text-muted-foreground">
          Total items: <span className="font-semibold">{totalItems}</span>
        </div>

        <DialogFooter className="mt-4">
          <ThemeButton
            type="submit"
            disabled={isPending || unifiedList.length === 0}
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </ThemeButton>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};
