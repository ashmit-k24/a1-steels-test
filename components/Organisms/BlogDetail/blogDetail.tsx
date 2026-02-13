"use client";

import { useBlogDetail } from "@/providers/blogDetailPage";
import React from "react";
import Footer from "../Footer/Footer";
import BlogBanner from "@/components/Molecules/BlogDetailPg/BlogBanner";
import ContentSection from "@/components/Molecules/BlogDetailPg/contentSection";
import BlogDetailSkeleton from "@/components/Molecules/BlogDetailPg/BlogDetailSkeleton";

interface BlogDetailPageProps {
  params: string;
}

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ params }) => {
  const { data: blogData, isLoading } = useBlogDetail(params);
  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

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
