import Home from "@/components/Organisms/Home/Home";
import type { BlogPost } from "@/providers/recentPostsFetching";
import type { PageRecord } from "@/types/page";
import React from "react";
import Footer from "../Organisms/Footer/Footer";

interface HomePageProps {
  initialHomeData?: PageRecord | null;
  initialFooterData?: PageRecord | null;
  initialRecentPosts?: BlogPost[];
}

const HomePage = ({
  initialHomeData = null,
  initialFooterData = null,
  initialRecentPosts = [],
}: HomePageProps) => {
  return (
    <>
      <Home
        initialHomeData={initialHomeData}
        initialRecentPosts={initialRecentPosts}
      />
      <Footer initialFooterData={initialFooterData} />
    </>
  );
};

export default HomePage;
