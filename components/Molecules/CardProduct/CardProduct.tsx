"use client";

import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

/** ACF types (shape inferred from your payload) */
type ACFImage = {
  url: string;
  width?: number;
  height?: number;
  title?: string;
};

type ACFLink = {
  title: string;
  url: string;
  target: "_blank" | "" | "_self";
};

type ACFProduct = {
  product_image: ACFImage & { width?: number; height?: number };
  title: string;
  link: ACFLink;
};

type ACFOurProduct = {
  heading?: string;
  cta?: ACFLink;
  products: ACFProduct[];
};

type HoverVariant = "slide-down" | "slide-left" | "slide-right";

interface Product {
  id: string;
  title: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  hoverVariant: HoverVariant;
  href?: string;
  target?: string;
}

interface Props {
  /** Pass the ACF object `acf.our_product` */
  data: ACFOurProduct;
}

/** Hover transitions */
const hoverVariants: Record<HoverVariant, string> = {
  "slide-down": "translate-y-0 group-hover:translate-y-[150%]",
  "slide-left": "translate-x-0 group-hover:-translate-x-[150%]",
  "slide-right": "translate-x-0 group-hover:translate-x-[150%]",
};

/** Choose nice variants by column position */
const pickVariant = (rowIdx: number, colIdx: number): HoverVariant => {
  // Row patterns like your static layout:
  // Row 1: down, left, right
  // Row 2: down, down
  // Row 3: down, left, right
  const patterns: HoverVariant[][] = [
    ["slide-down", "slide-left", "slide-right"],
    ["slide-down", "slide-down"],
    ["slide-down", "slide-left", "slide-right"],
  ];
  const row = patterns[rowIdx % patterns.length];
  return row[colIdx % row.length];
};

/** Chunk products into rows sized [3,2,3] and repeat if more */
const chunkByLayout = <T,>(items: T[], layout = [3, 2, 3]): T[][] => {
  const rows: T[][] = [];
  let i = 0;
  let layoutIdx = 0;
  while (i < items.length) {
    const take = layout[layoutIdx % layout.length];
    rows.push(items.slice(i, i + take));
    i += take;
    layoutIdx++;
  }
  return rows;
};

const DynamicProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <ProductCard className="group relative h-[314px] overflow-hidden rounded-3xl bg-[#F0F0F0] pt-[30px]">
      <ProductCardTitle className="text-[28px] font-normal px-9">
        {product.title || ""}
      </ProductCardTitle>

      <a
        href={product.href || "#"}
        target={product.target || "_self"}
        rel={product.target === "_blank" ? "noopener noreferrer" : undefined}
        className="absolute inset-0"
        aria-label={product.title}
      />

      <div
        className={`
          pointer-events-none absolute left-0 right-0 mx-auto bottom-0
          ${hoverVariants[product.hoverVariant]}
          transition-transform duration-[1000ms]
          ease transform-gpu will-change-transform motion-reduce:transition-none
        `}
      >
        <Image
          src={product.imageUrl}
          width={product.imageWidth}
          height={product.imageHeight}
          alt={product.title}
          className="block w-full h-full"
        />
      </div>

      <div className="right_arrow absolute bottom-[30px] right-[30px] group-hover:bg-theme h-[45px] w-[45px] rounded-full flex items-center justify-center transition-all group-hover:rotate-45 duration-500 invert-0 group-hover:invert-[1]">
        <Image
          src={IMAGE_URLS.ArrowRight}
          width={18}
          height={14}
          alt={`${product.title} arrow`}
        />
      </div>
    </ProductCard>
  );
};

export default function CardProduct({ data }: Props) {
  console.log("Data:", data);

  const heading = data?.heading ?? "Our Products";
  const cta = data?.cta;

  // Normalize ACF items to Product[]
  const normalized: Product[] = (data?.products ?? []).map((p, idx) => {
    const img = p.product_image;
    const width = Number(img?.width) || 838; // safe fallback
    const height = Number(img?.height) || 628; // safe fallback

    return {
      id: `${idx}`,
      title: p.title || img?.title || "Product",
      imageUrl: img?.url,
      imageWidth: width,
      imageHeight: height,
      // placeholder; actual variant applied after chunking (row/col aware)
      hoverVariant: "slide-down",
      href: p.link?.url || "#",
      target: p.link?.target || "_self",
    };
  });

  // Chunk into rows [3,2,3] (repeats if more items exist)
  const rows = chunkByLayout(normalized, [3, 2, 3]).map((row, rIdx) =>
    row.map((prod, cIdx) => ({
      ...prod,
      hoverVariant: pickVariant(rIdx, cIdx),
    })),
  );

  return (
    <section className="sec_padding ProductSection">
      <div className="container">
        <div className="flex items-center justify-between mb-[50px]">
          <h2 className="section-title-h2 uppercase">{heading}</h2>

          {cta?.url ? (
            <ThemeButton
              variant="primary"
              href={cta.url}
              target={cta.target || "_self"}
            >
              {cta.title || "View All Products"}
            </ThemeButton>
          ) : null}
        </div>

        {/* Render rows respecting your original 3/2/3 layout */}
        {rows.map((row, i) => (
          <div
            key={`row-${i}`}
            className={`grid gap-8 ${
              row.length === 2 ? "grid-cols-2" : "grid-cols-3"
            } ${i > 0 ? "mt-8" : ""}`}
          >
            {row.map((product) => (
              <DynamicProductCard key={product.id} product={product} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
