import Link from "next/link";
import React from "react";
import CareerForm from "./CareerForm";

const CareerBanner = () => {
  return (
    <section
      className="CareerBanner sec_padding relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://webominds.xyz/a1steels/wp-content/uploads/2025/11/career-banner.webp')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#c2ffee]/80"></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="container">
          <div className="flex gap-14">
            <div className="w-7/12 my-auto">
              <h1 className="section-title-h2 font-medium uppercase">
                build your future with us
              </h1>
              <p className="mt-4 text-[18px] max-w-[90%]">
                At A1 Steels, we’re building more than just structures, we’re
                building a team driven by innovation and excellence. As a
                leading steel aggregator, we offer opportunities for growth,
                leadership, and real impact in the construction industry.
                Whether you&apos;re starting out or bringing years of
                experience, your future starts here.
              </p>

              <p className="my-4 text-[18px]">
                Simply apply through the form or email to
              </p>
              <Link
                href="mailto:careers@a1steels.com"
                className="text-[24px] font-normal"
              >
                careers@a1steels.com
              </Link>
            </div>
            <div className="w-5/12">
              <CareerForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerBanner;
