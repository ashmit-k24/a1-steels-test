import React from "react";
import {
  ProductCard,
  ProductCardDescription,
  ProductCardTitle,
} from "../../Atoms/ProductCard/ProductCards";
import ThemeButton from "../../Atoms/ThemeButton/ThemeButton";
import Image from "next/image";

export default function Blog() {
  return (
    <section className="Blog sec_padding !pt-0">
      <div className="container">
        <div className="flex">
          <h2 className="section-title-h2 uppercase">Blogs</h2>
        </div>
        <div className="flex gap-8 mt-14">
          <div className="w-5/12">
            <ProductCard className="gap-2">
              <Image
                src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog.webp"
                width={1000}
                height={1000}
                alt="Blog Image 1"
                className="mb-6 h-[425px] w-full rounded-[20px]"
              />
              <ProductCardTitle className="text-[24px] text-[#0F0F0F] leading-[120%] font-normal">
                How TMT bars are transforming the landscape of India’s
                construction?
              </ProductCardTitle>
              <ProductCardDescription>
                <p className="text-[#0F0F0F]/70 leading-[150%]">
                  Construction is among the most important sectors of the Indian
                  economy, generating approximately 8 percent of its GDP.
                </p>
              </ProductCardDescription>

              <p className="text-[#0F0F0F]/40 text-[14px] mt-1">
                Sep, 15/05/2025
              </p>

              <ThemeButton variant="primary" className="max-w-[130px] mt-4">
                Read More
              </ThemeButton>
            </ProductCard>
          </div>
          <div className="w-7/12">
            <ProductCard className="gap-2">
              <div className="flex gap-5">
                <div className="w-4/12">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog-2.webp"
                    width={1000}
                    height={1000}
                    alt="Blog Image 1"
                    className="mb-6 h-[202px] w-full rounded-[20px]"
                  />
                </div>

                <div className="w-8/12 my-auto">
                  <ProductCardTitle className="text-[24px] text-[#0F0F0F] leading-[120%] font-normal">
                    How TMT bars are transforming the landscape of India’s
                    construction?
                  </ProductCardTitle>

                  <p className="text-[#0F0F0F]/40 text-[14px] mt-2">
                    Sep, 15/05/2025
                  </p>

                  <ThemeButton variant="primary" className="max-w-[130px] mt-4">
                    Read More
                  </ThemeButton>
                </div>
              </div>
            </ProductCard>
            <ProductCard className="gap-2">
              <div className="flex gap-5">
                <div className="w-4/12">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog-3.webp"
                    width={1000}
                    height={1000}
                    alt="Blog Image 1"
                    className="mb-6 h-[202px] w-full rounded-[20px]"
                  />
                </div>

                <div className="w-8/12 my-auto">
                  <ProductCardTitle className="text-[24px] text-[#0F0F0F] leading-[120%] font-normal">
                    How TMT bars are transforming the landscape of India’s
                    construction?
                  </ProductCardTitle>

                  <p className="text-[#0F0F0F]/40 text-[14px] mt-2">
                    Sep, 15/05/2025
                  </p>

                  <ThemeButton variant="primary" className="max-w-[130px] mt-4">
                    Read More
                  </ThemeButton>
                </div>
              </div>
            </ProductCard>
            <ProductCard className="gap-2">
              <div className="flex gap-5">
                <div className="w-4/12">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog-4.webp"
                    width={1000}
                    height={1000}
                    alt="Blog Image 1"
                    className="mb-6 h-[202px] w-full rounded-[20px]"
                  />
                </div>

                <div className="w-8/12 my-auto">
                  <ProductCardTitle className="text-[24px] text-[#0F0F0F] leading-[120%] font-normal">
                    How TMT bars are transforming the landscape of India’s
                    construction?
                  </ProductCardTitle>

                  <p className="text-[#0F0F0F]/40 text-[14px] mt-2">
                    Sep, 15/05/2025
                  </p>

                  <ThemeButton variant="primary" className="max-w-[130px] mt-4">
                    Read More
                  </ThemeButton>
                </div>
              </div>
            </ProductCard>
          </div>
        </div>
      </div>
    </section>
  );
}
