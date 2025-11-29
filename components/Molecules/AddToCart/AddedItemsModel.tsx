"use client";

import React from "react";
import Image from "next/image";
import { DialogContent, DialogFooter } from "@/components/ui/dialog";
import { useProductContext } from "@/context/ProductContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IMAGE_URLS } from "@/constants/images.constants";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { Input } from "@/components/ui/input";

export const AddedItemsModel: React.FC = () => {
  const { products } = useProductContext();

  const totalItems = products.reduce(
    (sum, item) => sum + (item.quantity ?? 1),
    0,
  );

  return (
    <DialogContent className="!max-w-7xl w-full">
      <div className="flex gap-8">
        {/* LEFT SIDE TEXT */}
        <div className="w-6/12 pr-4">
          <h3 className="text-[32px] leading-[1.2] font-medium text-black ">
            Request For Quotation
          </h3>
          <p>
            Review your selected items before submitting your quotation request.
          </p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="w-4/12 ml-auto pl-4 space-y-4 pr-6">
          {/* Full Name */}
          {/* Full Name */}
          <div className="flex gap-4 items-center">
            <div className="w-6/12 text-right">
              <label className="text-sm font-medium text-black">
                Full Name
              </label>
            </div>
            <div className="w-6/12">
              <Input
                type="text"
                placeholder="Enter your full name"
                className="bg-white"
              />
            </div>
          </div>

          {/* ZIP Code */}
          <div className="flex gap-4 items-center">
            <div className="w-6/12 text-right">
              <label className="text-sm font-medium text-black">ZIP Code</label>
            </div>
            <div className="w-6/12">
              <Input
                type="text"
                placeholder="Enter your ZIP Code"
                className="bg-white"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="flex gap-4 items-center">
            <div className="w-6/12 text-right">
              <label className="text-sm font-medium text-black">
                Phone Number
              </label>
            </div>
            <div className="w-6/12">
              <Input
                type="tel"
                placeholder="Enter your phone number"
                className="bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table preview of items */}
      <div className="mt-4 rounded-xl bg-white overflow-hidden">
        {products.length === 0 ? (
          <div className="p-6 text-sm text-muted-foreground">
            No items selected. Please add items before submitting a quotation
            request.
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-[#0079564D] ">
              <TableRow>
                <TableHead className="text-black w-[50px] py-3 px-4">
                  Image
                </TableHead>
                <TableHead className="text-black py-3">Product</TableHead>
                <TableHead className="text-black w-[110px] py-3">
                  Size
                </TableHead>
                <TableHead className="text-black w-[110px] py-3">
                  Length
                </TableHead>
                <TableHead className="text-black w-[110px] py-3">
                  Thickness
                </TableHead>
                <TableHead className="text-black w-[90px] py-3 text-right">
                  Quantity
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="bg-[#F9F9F9]">
              {products.map((item) => (
                <TableRow key={item.id}>
                  {/* Image */}
                  <TableCell className="py-3 px-4">
                    {item.image?.url ? (
                      <div className="h-10 w-10 overflow-hidden rounded-md bg-muted">
                        <Image
                          src={item.image.url || IMAGE_URLS.NO_IMAGE_FOUND}
                          alt={item.image.alt || item.title || "Product"}
                          width={40}
                          height={40}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-10 w-10 rounded-md border bg-muted flex items-center justify-center text-[10px] text-muted-foreground">
                        No image
                      </div>
                    )}
                  </TableCell>

                  {/* Title */}
                  <TableCell className="py-3 align-top">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {item.dimensions?.size && (
                        <>Size: {item.dimensions.size} </>
                      )}
                      {item.dimensions?.length && (
                        <>· Length: {item.dimensions.length} </>
                      )}
                      {item.dimensions?.thickness && (
                        <>· Thickness: {item.dimensions.thickness}</>
                      )}
                    </p>
                  </TableCell>

                  {/* Size */}
                  <TableCell className="py-3 text-xs text-muted-foreground">
                    {item.dimensions?.size || "-"}
                  </TableCell>

                  {/* Length */}
                  <TableCell className="py-3 text-xs text-muted-foreground">
                    {item.dimensions?.length || "-"}
                  </TableCell>

                  {/* Thickness */}
                  <TableCell className="py-3 text-xs text-muted-foreground">
                    {item.dimensions?.thickness || "-"}
                  </TableCell>

                  {/* Quantity */}
                  <TableCell className="py-3 text-center text-muted-foreground">
                    <span className="text-sm ">{item.quantity ?? 1}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Summary */}
      <div className="mt-4 text-xs text-muted-foreground">
        Total items: <span className="font-semibold">{totalItems}</span>
      </div>

      <DialogFooter className="mt-6">
        <ThemeButton>Submit Request</ThemeButton>
      </DialogFooter>
    </DialogContent>
  );
};
