"use client";

import React, { useMemo } from "react";
import { useProductCategories } from "@/providers/useProductCategories";
import Link from "next/link";

type WPProduct = {
  id: number;
  title?: { rendered?: string };
  ["product-cat"]?: number[];
};

type CatData = {
  _fields: string;
  per_page: number;
};

export default function Breadcrumb({
  productsCardData,
}: {
  productsCardData: unknown;
  params: string;
}) {
  // normalize products to an array
  const productsArr = useMemo<WPProduct[]>(
    () =>
      Array.isArray(productsCardData) ? (productsCardData as WPProduct[]) : [],
    [productsCardData],
  );

  // fetch categories once (only fields we need)
  const { data: catData, isLoading: catLoading } = useProductCategories({
    _fields: "id,name,slug",
    per_page: 100,
  } as CatData);

  // collect all term IDs used by the products
  const productTermIds = useMemo(() => {
    const out = new Set<number>();
    productsArr.forEach((p) =>
      (p["product-cat"] || []).forEach((tid) => out.add(tid)),
    );
    return out;
  }, [productsArr]);

  // find the first category in catData that matches any product term id
  const matchedCategoryName = useMemo(() => {
    if (!Array.isArray(catData) || !productTermIds.size) return null;
    const match = (catData as Array<{ id: number; name: string }>).find((c) =>
      productTermIds.has(c.id),
    );
    return match?.name || null;
  }, [catData, productTermIds]);

  // last breadcrumb segment: prefer first product title; fallback to params
  const lastSegment =
    productsArr[0]?.title?.rendered &&
    productsArr[0].title.rendered.trim().length
      ? productsArr[0].title.rendered
      : "…";

  return (
    <div className="text-[20px] text-black leading-[50px] mb-6">
      <Link href={"/"} className="hover:text-theme transition-all duration-300">
        Home
      </Link>{" "}
      / {catLoading ? "…" : matchedCategoryName || "…"} / {lastSegment}
    </div>
  );
}
