import React from "react";
import ContactOrg from "../Organisms/ContactOrg/ContactOrg";
import Footer from "../Organisms/Footer/Footer";
import type { PageRecord } from "@/types/page";

interface ContactPageProps {
  initialPageData?: PageRecord | null;
  initialFooterData?: PageRecord | null;
}

export default function ContactPage({
  initialPageData = null,
  initialFooterData = null,
}: ContactPageProps) {
  return (
    <div>
      <ContactOrg initialPageData={initialPageData} />
      <Footer initialFooterData={initialFooterData} />
    </div>
  );
}
