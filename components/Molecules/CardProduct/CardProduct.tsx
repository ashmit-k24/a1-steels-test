"use client";

import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React, { Fragment, useMemo } from "react";

type HoverVariant = "slide-down" | "slide-left" | "slide-right";

const hoverVariants: Record<HoverVariant, string> = {
  "slide-down": "translate-y-0 group-hover:translate-y-[150%]",
  "slide-left": "translate-x-0 group-hover:-translate-x-[150%]",
  "slide-right": "translate-x-0 group-hover:translate-x-[150%]",
};

interface ACFLink {
  title?: string;
  url?: string;
  target?: string;
}
interface ACFImage {
  url?: string;
  title?: string;
  alt?: string;
}
interface ACFProductItem {
  product_image?: ACFImage;
  title?: string;
  link?: ACFLink;
}

interface CardProductProps {
  data:
    | {
        acf?: {
          our_product?: {
            heading?: string;
            cta?: { url?: string; title?: string; target?: string };
            products?: ACFProductItem[];
          };
        };
      }
    | Array<{
        acf?: {
          our_product?: {
            heading?: string;
            cta?: { url?: string; title?: string; target?: string };
            products?: ACFProductItem[];
          };
        };
      }>;
}

function chunkWithPattern<T>(arr: T[], pattern: number[] = [3, 2, 3]): T[][] {
  const rows: T[][] = [];
  let i = 0;
  let p = 0;
  while (i < arr.length) {
    const take = pattern[p % pattern.length];
    rows.push(arr.slice(i, i + take));
    i += take;
    p += 1;
  }
  return rows;
}

function getHoverVariantByIndex(i: number): HoverVariant {
  // const cycle: HoverVariant[] = ["slide-down", "slide-left", "slide-right"];
  const cycle: HoverVariant[] = ["slide-down"];
  return cycle[i % cycle.length];
}

const DynamicProductCard: React.FC<{
  item: ACFProductItem;
  hoverVariant: HoverVariant;
}> = ({ item, hoverVariant }) => {
  const img = item.product_image;
  const title = item.title || img?.title || "Product";
  const linkUrl = item.link?.url || "#";
  const linkTarget = item.link?.target || "_self";

  return (
    <a
      href={linkUrl}
      target={linkTarget}
      rel={linkTarget === "_blank" ? "noopener noreferrer" : undefined}
    >
      <ProductCard className="group relative h-[300px] sm:h-[350px] md:h-[314px] overflow-hidden rounded-3xl bg-[#F0F0F0] pt-[30px]">
        <ProductCardTitle className="text-[28px] font-normal px-9">
          {title || ""}
        </ProductCardTitle>

        {img?.url && (
          <div
            className={[
              "pointer-events-none absolute left-0 right-0 mx-auto bottom-0",
              hoverVariants[hoverVariant],
              "transition-transform duration-[1000ms] ease transform-gpu will-change-transform motion-reduce:transition-none",
              "w-[90%] max-w-[480px]",
            ].join(" ")}
          >
            <Image
              src={img.url || IMAGE_URLS.NO_IMAGE_FOUND}
              alt={img.alt || title}
              width={800}
              height={600}
              className="block w-full h-auto"
              priority={false}
            />
          </div>
        )}

        <div className="absolute bottom-[30px] right-[30px] group-hover:bg-theme h-[45px] w-[45px] rounded-full flex items-center justify-center transition-all group-hover:rotate-45 duration-500 ">
          <Image
            src={IMAGE_URLS.ArrowRight}
            width={18}
            height={14}
            alt={`${title} arrow`}
            className="invert-0 group-hover:invert-[1]"
          />
        </div>
      </ProductCard>
    </a>
  );
};

const CardProduct: React.FC<CardProductProps> = ({ data }) => {
  // 1) Normalize WP response (array vs object)
  const pageObj = useMemo(() => {
    if (Array.isArray(data)) return data[0] ?? {};
    return data ?? {};
  }, [data]);

  // 2) Safely read section
  const section = pageObj?.acf?.our_product ?? {};
  const heading = section?.heading ?? "";
  const cta = section?.cta ?? {};
  const products: ACFProductItem[] = Array.isArray(section?.products)
    ? section.products!
    : [];

  if (process.env.NODE_ENV !== "production") {
    // console.log("[CardProduct] our_product:", section);
  }

  const rows = chunkWithPattern(products, [3, 2, 3]);

  const gridColsByCount: Record<number, string> = {
    1: "grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "grid-cols-4",
  };

  return (
    <section className="sec_padding ProductSection">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between mb-[50px]">
          <h2
            className="section-title-h2 uppercase"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
          />
          {(cta?.title || cta?.url) && (
            <ThemeButton
              variant="primary"
              href={cta?.url || "#"}
              size="lg"
              className="mt-4 md:mt-0"
            >
              {cta?.title || "Learn More"}
            </ThemeButton>
          )}
        </div>

        {/* If there are products, render them; else show a gentle empty state */}
        {rows.map((row, rowIdx) => (
          <Fragment key={`row-${rowIdx}`}>
            <div
              className={[
                "grid gap-8",
                gridColsByCount[Math.min(row.length, 4)] || "grid-cols-3",
                rowIdx > 0 ? "mt-8" : "",
              ].join(" ")}
            >
              {row.map((item, colIdx) => (
                <DynamicProductCard
                  key={`prod-${rowIdx}-${colIdx}-${
                    item.title || item.product_image?.url || colIdx
                  }`}
                  item={item}
                  hoverVariant={getHoverVariantByIndex(colIdx)}
                />
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
};

export default CardProduct;
