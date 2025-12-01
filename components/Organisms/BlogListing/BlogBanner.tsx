"use client";
import React from "react";
import Breadcrumb from "../../Molecules/BlogListing/Breadcrumb";

type BlogBannerMedia = {
  url?: string;
  title?: string;
  alt?: string;
};

type BlogBlock = {
  heading?: string;
  description?: string;
  blog_banner?: BlogBannerMedia;
};

type CrumbItem = {
  label: string;
  href?: string;
  scroll?: boolean;
};

interface BlogBannerProps {
  data: {
    acf?: {
      blog?: BlogBlock;
    };
  };
  breadcrumbItems?: CrumbItem[];
}

const BlogBanner: React.FC<BlogBannerProps> = ({ data }) => {
  return (
    <section className="BlogBanner">
      <div className="blog_banner py-20 md:py-30 xl:py-40 bg-[url('https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog-banner-scaled.webp')] bg-cover bg-center text-white bg-no-repeat w-full text-center flex flex-col justify-end items-center">
        <div className="container">
          <h2 className="section-title-h2 uppercase">
            reinforcement bars (TMT rebars)
          </h2>
          <h6 className="font-bold my-3">STRENGTH THAT BUILDS FUTURE</h6>
          <p className="mt-3">
            At A1 Steels, we supply high-quality TMT Rebars that form the
            backbone of every strong and lasting structure. Trusted by
            engineers, <br /> architects, and contractors across Tamil Nadu, our
            reinforcement bars are designed to deliver unmatched strength,
            flexibility, and <br /> durability for all types of construction,
            from homes to highways.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogBanner;
