"use client";

import React from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useProductContext } from "@/context/ProductContext";
import { IMAGE_URLS } from "@/constants/images.constants";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Dialog, DialogTrigger } from "@/components/ui/dialog";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { AddedItemsModel } from "./AddedItemsModel";

const AddedItems: React.FC = () => {
  const { products, removeProduct, clearAll, updateProduct } =
    useProductContext();

  const hasItems = products?.length > 0;

  const handleIncrement = (id: string, qty: number) => {
    updateProduct(id, { quantity: qty + 1 });
  };

  const handleDecrement = (id: string, qty: number) => {
    if (qty <= 1) {
      removeProduct(id);
      return;
    }
    updateProduct(id, { quantity: qty - 1 });
  };

  return (
    <section className="AddedItems sec_padding">
      <div className="container">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="section-title-h2">Added Items</h2>

          {hasItems && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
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
          <div className="rounded-xl overflow-hidden bg-white">
            <Table>
              {/* HEADER */}
              <TableHeader className="bg-[#0079564D]">
                <TableRow>
                  <TableHead className="w-[40px] py-3 px-4 text-black" />
                  <TableHead className="py-3 text-black">Product</TableHead>
                  <TableHead className="w-[100px] py-3 text-black">
                    Size
                  </TableHead>
                  <TableHead className="w-[90px] py-3 text-black">
                    Length
                  </TableHead>
                  <TableHead className="w-[100px] py-3 text-black">
                    Thickness
                  </TableHead>
                  <TableHead className="w-[160px] py-3 text-black">
                    Quantity
                  </TableHead>
                  <TableHead className="w-[60px] py-3 pr-4 text-black">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              {/* BODY */}
              <TableBody className="bg-[#F9F9F9]">
                {products.map((item) => (
                  <TableRow key={item.id}>
                    {/* Image */}
                    <TableCell className="py-4 px-6">
                      {item.image?.url ? (
                        <div className="h-12 w-12 overflow-hidden rounded-md bg-muted">
                          <Image
                            src={item.image.url || IMAGE_URLS.NO_IMAGE_FOUND}
                            alt={item.image.alt || item.title || "Product"}
                            width={48}
                            height={48}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-12 w-12 rounded-md border bg-muted flex items-center justify-center text-[10px] text-muted-foreground">
                          No image
                        </div>
                      )}
                    </TableCell>

                    {/* Title */}
                    <TableCell className="py-4">
                      <span className="text-sm font-medium">{item.title}</span>
                    </TableCell>

                    {/* Size */}
                    <TableCell className="py-4">
                      <span className="text-xs text-muted-foreground">
                        {item.dimensions?.size || "-"}
                      </span>
                    </TableCell>

                    {/* Length */}
                    <TableCell className="py-4">
                      <span className="text-xs text-muted-foreground">
                        {item.dimensions?.length || "-"}
                      </span>
                    </TableCell>

                    {/* Thickness */}
                    <TableCell className="py-4">
                      <span className="text-xs text-muted-foreground">
                        {item.dimensions?.thickness || "-"}
                      </span>
                    </TableCell>

                    {/* Quantity Controls */}
                    <TableCell className="py-4">
                      <div className="flex justify-center items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleDecrement(item.id, item.quantity)
                          }
                          className="cursor-pointer h-7 w-7 rounded-full border border-gray-300 flex items-center justify-center text-lg leading-none"
                        >
                          −
                        </button>

                        <span className="min-w-[24px] text-center text-sm font-medium">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            handleIncrement(item.id, item.quantity)
                          }
                          className="cursor-pointer h-7 w-7 rounded-full   bg-[#016c4e] text-white flex items-center justify-center text-lg leading-none"
                        >
                          +
                        </button>
                      </div>
                    </TableCell>

                    {/* Remove */}
                    <TableCell className="py-4 text-right">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-xs text-red-500 flex justify-center cursor-pointer"
                          >
                            <Image
                              src={IMAGE_URLS.PRODUCT_DELETE}
                              width={20}
                              height={20}
                              alt="delete"
                            />
                          </Button>
                        </AlertDialogTrigger>

                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Remove this item?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This will remove{" "}
                              <span className="font-semibold">
                                {item.title}
                              </span>{" "}
                              from your list.
                            </AlertDialogDescription>
                          </AlertDialogHeader>

                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-red-600 hover:bg-red-700"
                              onClick={() => removeProduct(item.id)}
                            >
                              Yes, remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Quotation Button + Modal */}
        <div className="flex justify-end mt-20">
          <Dialog>
            <DialogTrigger asChild>
              <ThemeButton disabled={!hasItems} className="cursor-pointer">
                Request For Quotation
              </ThemeButton>
            </DialogTrigger>

            {/* Modal content in separate component */}
            <AddedItemsModel />
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default AddedItems;
