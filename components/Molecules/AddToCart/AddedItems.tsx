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

// ⬇️ import AlertDialog bits from shadcn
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

const AddedItems: React.FC = () => {
  const { products, removeProduct, clearAll } = useProductContext();

  const hasItems = products?.length > 0;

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
              className="text-xs"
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
                  <TableHead className="w-[60px] py-4 px-6 text-black">
                    Product
                  </TableHead>
                  <TableHead className="py-4 text-black"></TableHead>
                  <TableHead className="w-[110px] py-4 text-black">
                    Size
                  </TableHead>
                  <TableHead className="w-[110px] py-4 text-black">
                    Length
                  </TableHead>
                  <TableHead className="w-[110px] py-4 text-black">
                    Thickness
                  </TableHead>
                  <TableHead className="w-[80px] py-4 text-black">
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
                            alt={
                              item.image.alt ||
                              item.image.title ||
                              item.title ||
                              "Product"
                            }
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
                        {item?.dimensions?.size || "-"}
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

                    {/* Remove with confirmation */}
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
                              alt="product delete"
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
                              from your list. You can always add it again from
                              the products list.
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
      </div>
    </section>
  );
};

export default AddedItems;
