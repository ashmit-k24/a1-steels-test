import Image from "next/image";
import React from "react";

export default function ConstructionMaterials() {
  return (
    <section className="ConstructionMaterials sec_padding bg-[#F0F0F0]">
      <div className="container">
        <h2 className="section-title-h2 text-center">
          looking for the right construction materials?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          <div className="grid-item bg-white rounded-[24px] px-[30px] py-[50px] sm:py-[40px] xl:py-[60px] text-center">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Get-expert-recommendations.svg"
              alt="Get expert recommendations"
              height={54}
              width={54}
              className="h-auto w-auto object-contain mx-auto"
            />
            <p className="text-[20px] mt-4">Get expert recommendations</p>
          </div>
          <div className="grid-item bg-white rounded-[24px] px-[30px] py-[50px] sm:py-[40px] xl:py-[60px] text-center">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Get-expert-recommendations.svg"
              alt="Check availability & delivery options"
              height={54}
              width={54}
              className="h-auto w-auto object-contain mx-auto"
            />
            <p className="text-[20px] mt-4">
              Check availability & delivery options
            </p>
          </div>
          <div className="grid-item bg-white rounded-[24px] px-[30px] py-[50px] sm:py-[40px] xl:py-[60px] text-center">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Get-expert-recommendations.svg"
              alt="Request a call-back or quotation"
              height={54}
              width={54}
              className="h-auto w-auto object-contain mx-auto"
            />
            <p className="text-[20px] mt-4">Request a call-back or quotation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
