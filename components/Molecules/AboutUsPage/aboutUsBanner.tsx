import Image from "next/image";
import Link from "next/link";
import React from "react";

interface AboutUsBannerProps {
  data: any;
}

const AboutUsBanner: React.FC<AboutUsBannerProps> = ({ data }) => {
  console.log(data, "data");

  return (
    <section className="AboutUsBanner sec_padding">
      <div className="container">
        <div className="breadcrumb">
          <p>
            <Link
              href={"/"}
              className="hover:text-theme transition-all duration-500"
            >
              Home /
            </Link>{" "}
            About Us
          </p>
        </div>

        <div className="content-section flex gap-32">
          <div className="w-5/12 section-title-h2 font-medium uppercase">
            Build on trust driven by quality
          </div>
          <div className="w-7/12">
            <p></p>
          </div>
        </div>

        <div className="banner-grid">
          <div className="w-7/12">{/* <Image src={}/> */}</div>
          <div className="w-5/12"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
