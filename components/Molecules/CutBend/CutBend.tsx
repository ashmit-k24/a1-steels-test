import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import React from "react";
import Image from "next/image";

export default function CutBend() {
  return (
    <section className="CutBend sec_padding !pt-0">
      <div className="container">
        <div className="top-area text-center">
          <h2 className="section-title-h2 uppercase">A1 Steels cut & bend</h2>
          <p className="text-center max-w-[1000px] mx-auto mt-4 ">
            Cut & Bend(CAB)is an off-site rebar solution that converts raw TMT
            bars into accurately shaped components using automated machines.
            Learn more about how our Cut & Bend Facility can power your next
            project to success!
          </p>
          <ThemeButton href="/" variant="primary" className="mt-5" size="lg">
            Know More
          </ThemeButton>
        </div>

        <div className="flex gap-7 mt-16">
          <div className="w-7/12">
            <div className="grid grid-cols-2 gap-4">
              <ProductCard className="bg-[#F0F0F0] rounded-3xl px-4 py-12 text-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/On-time-delivery.svg"
                  width="55"
                  height="55"
                  alt=""
                  className="mx-auto w-[55px] h-[55px]"
                />
                <ProductCardTitle className="text-[20px] leading-[130%] font-normal">
                  On-time, <br /> in-full delivery
                </ProductCardTitle>
              </ProductCard>
              <ProductCard className="bg-[#F0F0F0] rounded-3xl px-4 py-12 text-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/On-time-delivery.svg"
                  width="55"
                  height="55"
                  alt=""
                  className="mx-auto w-[55px] h-[55px]"
                />
                <ProductCardTitle className="text-[20px] leading-[130%] font-normal">
                  Ideal for fast track infrastructure & residential project
                </ProductCardTitle>
              </ProductCard>
              <ProductCard className="bg-[#F0F0F0] rounded-3xl px-4 py-12 text-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/On-time-delivery.svg"
                  width="55"
                  height="55"
                  alt=""
                  className="mx-auto w-[55px] h-[55px]"
                />
                <ProductCardTitle className="text-[20px] leading-[130%] font-normal">
                  Minimized on-site <br />
                  wastage & Pilferage
                </ProductCardTitle>
              </ProductCard>
              <ProductCard className="bg-[#F0F0F0] rounded-3xl px-4 py-12 text-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/On-time-delivery.svg"
                  width="55"
                  height="55"
                  alt=""
                  className="mx-auto w-[55px] h-[55px]"
                />
                <ProductCardTitle className="text-[20px] leading-[130%] font-normal">
                  Efficient resource planning & reduced labour dependency
                </ProductCardTitle>
              </ProductCard>
            </div>
          </div>
          <div className="w-5/12">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/why-us.webp"
              width="618"
              height="445"
              alt=""
              className="mx-auto w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
