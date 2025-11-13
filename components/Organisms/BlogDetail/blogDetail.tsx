"use client";

import { useBlogDetail } from "@/providers/blogDetailPage";
import React from "react";
import Footer from "../Footer/Footer";
import BlogBanner from "@/components/Molecules/BlogDetailPg/BlogBanner";
import ContentSection from "@/components/Molecules/BlogDetailPg/contentSection";

interface BlogDetailPageProps {
  params: string;
}

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ params }) => {
  const { data: blogData, isLoading } = useBlogDetail(params);

  // const categoryId =
  //   (
  //     blogData as unknown as {
  //       category_details?: { category_id?: string | number }[];
  //     }
  //   )?.category_details?.[0]?.category_id ?? null;

  return (
    <>
      <BlogBanner data={blogData} isLoading={isLoading} />
      {!isLoading && (
        <>
          {blogData && <ContentSection data={blogData} />}

          <Footer />
        </>
      )}
    </>
  );
};

export default BlogDetailPage;
