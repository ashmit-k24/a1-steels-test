import BlogDetailPage from "@/components/Organisms/BlogDetail/blogDetail";

import { notFound } from "next/navigation";
import React from "react";

const blogDetailPg: React.FC<BlogDetailPgProps> = async ({ params }) => {
  const slug = params?.blogDetailPg;
  // const data = await getDetailPageData(
  // 	"posts",
  // 	slug
  // );
  // if (!data || data.length === 0) {
  // 	notFound();
  // }

  return (
    <>
      <BlogDetailPage params={slug} />
    </>
  );
};

export default blogDetailPg;
