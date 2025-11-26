import Image from "next/image";
import React from "react";

const CareerCta = () => {
  return (
    <section className="CareerCta relative bg-[#F0F0F0] py-30 mt-14">
      <Image
        src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/construction-high-rise-building-sunset-1.webp"
        height={554}
        width={452}
        className="h-auto w-auto absolute bottom-0 right-0"
        alt=""
      />
      <div className="container">
        <div className="w-7/12">
          <h2 className="section-title-h2">
            At A1 Steels, you&apos;re not just building a career, you&apos;re
            building the future of construction.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default CareerCta;
