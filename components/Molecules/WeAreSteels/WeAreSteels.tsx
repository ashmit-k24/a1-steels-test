import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import React from "react";

export default function WeAreSteels() {
  return (
    <section
      className="WeAreSteels sec_padding"
      style={{
        backgroundImage:
          "url('https://webominds.xyz/a1steels/wp-content/uploads/2025/10/we-are-a1-steels.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="flex justify-end">
          <div className="content-section bg-white py-10 px-8 max-w-[600px] w-full  rounded-3xl">
            <h2 className="section-title-h2 uppercase">We are a1 Steels</h2>
            <p className="mt-5 text-xl">
              Since 2020, A1 Steels has been a trusted source for certified
              construction materials. We go beyond supply — offering TMT bars,
              Cut & Bend solutions, and more, with a focus on precision, timely
              delivery, and end-to-end contact-us for projects of all sizes.
            </p>
            <ThemeButton variant="primary" size="lg" className="mt-8">
              View More
            </ThemeButton>
          </div>
        </div>
      </div>
    </section>
  );
}
