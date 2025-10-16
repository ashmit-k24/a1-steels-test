import Image from "next/image";
import React from "react";
import Faq from "./Faq";

export default function FaqSection() {
  return (
    <section className="FaqSection sec_padding">
      <div className="container">
        <div className="flex gap-6">
          <div className="w-1/2">
            <h2 className="section-title-h2 uppercase">
              Frequently Asked Questions
            </h2>
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/service-2.webp"
              alt="faq"
              width={1000}
              height={1000}
              className="mt-10 rounded-3xl h-[526px] w-full object-cover"
            />
          </div>
          <div className="w-1/2">
            <Faq />
          </div>
        </div>
      </div>
    </section>
  );
}
