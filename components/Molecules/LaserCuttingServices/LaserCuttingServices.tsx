import React from "react";
import Image from "next/image";

export default function LaserCuttingServices() {
  return (
    <section className="LaserCuttingServices sec_padding">
      <div className="container">
        <div className="top_part flex justify-between mb-16">
          <div className="w-6/12">
            <h2 className="section-title-h2 uppercase">
              Laser cutting <br /> Services
            </h2>
          </div>
          <div className="w-6/12">
            <p className="text-xl">
              Unlock the full potential of your steel with A1 steel tube laser
              cutting service – unmatched in the India for quality, accuracy and
              capacity. For simple, cut-to-length jobs or bespoke, intricate
              designs, we execute your vision with speed, efficiency and
              precision.
            </p>
          </div>
        </div>

        <div className="flex gap-6">
          <div className="w-8/12">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/service-1.webp"
              width="873"
              height="434"
              alt=""
              className="mx-auto w-full h-full object-cover rounded-3xl"
            />
          </div>
          <div className="w-4/12">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/service-2.webp"
              width="420"
              height="434"
              alt=""
              className="mx-auto w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
