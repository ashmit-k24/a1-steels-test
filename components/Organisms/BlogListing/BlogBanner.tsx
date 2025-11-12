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

const BlogBanner: React.FC<BlogBannerProps> = ({ data, breadcrumbItems }) => {
  const blog = data?.acf?.blog;

  const heading = blog?.heading || "Blog";

  const crumbs: CrumbItem[] =
    breadcrumbItems && breadcrumbItems.length
      ? breadcrumbItems
      : [{ label: "Home", href: "/", scroll: true }, { label: heading }];

  return (
    <section className="BlogBanner sec_padding !pb-0">
      <div className="container">
        <Breadcrumb items={crumbs} />
      </div>

      <div className="blog_banner h-[582px] bg-[url('https://webominds.xyz/a1steels/wp-content/uploads/2025/10/blog-banner-scaled.webp')] bg-cover bg-center text-white bg-no-repeat w-full pb-20 text-center flex flex-col justify-end items-center">
        <h2 className="section-title-h2">Blog</h2>
        <p className="mt-3">
          Uncover the ideas shaping tomorrow’s digital landscape — from
          visionary insights to <br /> emerging trends and expert perspectives.
        </p>
      </div>
    </section>
  );
};

export default BlogBanner;
