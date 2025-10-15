import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import Image from "next/image";
import React from "react";

export default function CardProduct() {
  return (
    <section className="CardProduct sec_padding">
      <div className="container">
        <div className="flex items-center justify-between">
          <h2 className="section-title-h2 uppercase">our products</h2>
          <ThemeButton variant="primary" href="/">
            View All Products
          </ThemeButton>
        </div>

        <div className="mt-[50px] grid grid-cols-3 gap-8">
          <ProductCard className="group relative h-[314px] overflow-hidden rounded-3xl bg-[#F0F0F0] px-9 pt-[30px]">
            <ProductCardTitle className="text-[32px] font-normal">
              Structural steel
            </ProductCardTitle>

            <div
              className="
                    pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2
                    translate-y-0 group-hover:translate-y-[150%]
                    transition-transform duration-[1000ms]
                    ease
                    transform-gpu will-change-transform motion-reduce:transition-none
                "
            >
              <Image
                src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Structural-steel.png"
                width={276}
                height={310}
                alt="Structural steel"
                className="block"
              />
            </div>
          </ProductCard>
        </div>
      </div>
    </section>
  );
}
