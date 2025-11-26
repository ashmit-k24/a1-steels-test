import Image from "next/image";
import React from "react";

const WhyWorkWithUs = () => {
  return (
    <section className="WhyWorkWithUs sec_padding h-screen">
      <div className="container">
        <div className="flex gap-20">
          <div className="w-4/12">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/why-work-with-us.webp"
              alt=""
              height={460}
              width={460}
              className="h-auto w-auto object-cover rounded-[24px]"
            />
          </div>
          <div className="w-8/12 my-auto">
            <h2 className="section-title-h2 uppercase text-center">
              why work with us
            </h2>

            <div className="grid grid-cols-2 gap-8 mt-20">
              <div className="grid-item flex gap-8 items-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/trust.svg"
                  alt=""
                  height={54}
                  width={54}
                  className="object-contain h-auto w-auto"
                />
                <p className="text-[20px] leading-[120%]">
                  Trusted by 8,000+ <br /> customers
                </p>
              </div>
              <div className="grid-item flex gap-8 items-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/trust.svg"
                  alt=""
                  height={54}
                  width={54}
                  className="object-contain h-auto w-auto"
                />
                <p className="text-[20px] leading-[120%]">
                  Trusted by 8,000+ <br /> customers
                </p>
              </div>
              <div className="grid-item flex gap-8 items-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/trust.svg"
                  alt=""
                  height={54}
                  width={54}
                  className="object-contain h-auto w-auto"
                />
                <p className="text-[20px] leading-[120%]">
                  Trusted by 8,000+ <br /> customers
                </p>
              </div>
              <div className="grid-item flex gap-8 items-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/trust.svg"
                  alt=""
                  height={54}
                  width={54}
                  className="object-contain h-auto w-auto"
                />
                <p className="text-[20px] leading-[120%]">
                  Trusted by 8,000+ <br /> customers
                </p>
              </div>
              <div className="grid-item flex gap-8 items-center">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/trust.svg"
                  alt=""
                  height={54}
                  width={54}
                  className="object-contain h-auto w-auto"
                />
                <p className="text-[20px] leading-[120%]">
                  Trusted by 8,000+ <br /> customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
