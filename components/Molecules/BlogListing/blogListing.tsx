import BlogCard from "@/components/Molecules/BlogListing/BlogCard";
import Footer from "@/components/Organisms/Footer/Footer";
import type { PostsQueryData } from "@/providers/blogDataFetching";
import type { PageRecord } from "@/types/page";
import BlogBanner from "../../Organisms/BlogListing/BlogBanner";

interface BlogListingProps {
  initialPage?: number;
  initialPostsData?: PostsQueryData;
  initialFooterData?: PageRecord | null;
}

export default function BlogListing({
  initialPage = 1,
  initialPostsData,
  initialFooterData = null,
}: BlogListingProps) {
  return (
    <>
      <BlogBanner
        data={{
          acf: undefined,
        }}
      />
      <BlogCard initialPage={initialPage} initialData={initialPostsData} />
      <Footer initialFooterData={initialFooterData} />
    </>
  );
}
