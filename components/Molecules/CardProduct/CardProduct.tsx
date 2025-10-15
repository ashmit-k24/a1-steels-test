import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

// Define hover effect variants
type HoverVariant = "slide-down" | "slide-left" | "slide-right";

interface Product {
  id: string;
  title: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  hoverVariant: HoverVariant;
}

interface DynamicProductCardProps {
  product: Product;
}

const hoverVariants: Record<HoverVariant, string> = {
  "slide-down": "translate-y-0 group-hover:translate-y-[150%]",
  "slide-left": "translate-x-0 group-hover:-translate-x-[150%]",
  "slide-right": "translate-x-0 group-hover:translate-x-[150%]",
};

const DynamicProductCard: React.FC<DynamicProductCardProps> = ({ product }) => {
  return (
    <ProductCard className="group relative h-[314px] overflow-hidden rounded-3xl bg-[#F0F0F0] pt-[30px]">
      <ProductCardTitle className="text-[28px] font-normal px-9">
        {product.title}
      </ProductCardTitle>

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

export default function CardProduct() {
  // Product data with hover variants
  const productsRow1: Product[] = [
    {
      id: "1",
      title: "Structural steel",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Structural-steel-1.png",
      imageWidth: 276,
      imageHeight: 310,
      hoverVariant: "slide-down",
    },
    {
      id: "2",
      title: "Rainforcement bars",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Rainforcement-bars.webp",
      imageWidth: 453,
      imageHeight: 310,
      hoverVariant: "slide-left",
    },
    {
      id: "3",
      title: "Bitumen",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Bitumen.png",
      imageWidth: 453,
      imageHeight: 310,
      hoverVariant: "slide-right",
    },
  ];

  const productsRow2: Product[] = [
    {
      id: "4",
      title: "Roofing Ceilings & Partitions",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Roofing-Ceilings-Partitions.webp",
      imageWidth: 453,
      imageHeight: 310,
      hoverVariant: "slide-down",
    },
    {
      id: "5",
      title: "Cements",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Cements.webp",
      imageWidth: 276,
      imageHeight: 310,
      hoverVariant: "slide-down",
    },
  ];

  const productsRow3: Product[] = [
    {
      id: "6",
      title: "Paints",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Paints.webp",
      imageWidth: 276,
      imageHeight: 310,
      hoverVariant: "slide-down",
    },
    {
      id: "7",
      title: "AAC Blocks",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/AAC-Blocks.png",
      imageWidth: 453,
      imageHeight: 310,
      hoverVariant: "slide-left",
    },
    {
      id: "8",
      title: "Wall Putty",
      imageUrl:
        "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Wall-Putty.webp",
      imageWidth: 453,
      imageHeight: 310,
      hoverVariant: "slide-right",
    },
  ];

  return (
    <section className="sec_padding ProductSection">
      <div className="container">
        <div className="flex items-center justify-between mb-[50px]">
          <h2 className="section-title-h2 uppercase">our products</h2>
          <ThemeButton variant="primary" href="/">
            View All Products
          </ThemeButton>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {productsRow1.map((product) => (
            <DynamicProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="grid grid-cols-2 mt-8 gap-8">
          {productsRow2.map((product) => (
            <DynamicProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8 mt-8">
          {productsRow3.map((product) => (
            <DynamicProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
