import React from "react";
import CareerPageOrg from "../Organisms/CareerPageOrg/CareerPageOrg";
import Footer from "../Organisms/Footer/Footer";
import type { PageRecord } from "@/types/page";

interface CareerPageProps {
  initialPageData?: PageRecord | null;
  initialFooterData?: PageRecord | null;
}

export default function CareerPage({
  initialPageData = null,
  initialFooterData = null,
}: CareerPageProps) {
  return (
    <>
      <CareerPageOrg initialPageData={initialPageData} />
      <Footer initialFooterData={initialFooterData} />
    </>
  );
}
