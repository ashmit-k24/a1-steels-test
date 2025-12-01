import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";

interface WeAreSteelsProps {
  data: {
    acf: {
      we_are_a1_steels: {
        background_image?: {
          url?: string;
          title?: string;
          alt?: string;
        };
        heading?: string;
        description?: string;
        cta?: {
          title?: string;
          url?: string;
        };
      };
    };
  };
}

const WeAreSteels: React.FC<WeAreSteelsProps> = ({ data }) => {
  const section = data?.acf?.we_are_a1_steels;
  if (!section) return null;

  const {
    heading = "",
    description = "",
    cta = { title: "", url: "" },
    background_image,
  } = section;

  const bgImageUrl = background_image?.url || IMAGE_URLS.PLACEHOLDER;

  return (
    <section
      className="WeAreSteels sec_padding"
      style={{
        backgroundImage: `url('${bgImageUrl}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="flex justify-end">
          <div className="content-section bg-white py-10 px-8 max-w-[600px] w-full rounded-3xl">
            <h2
              className="section-title-h2 uppercase"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
            />
            <p
              className="mt-5 text-[16px] md:text-xl"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
            />
            {(cta?.title || cta?.url) && (
              <ThemeButton
                size="lg"
                className="mt-8"
                variant="primary"
                href={cta?.url || "#"}
              >
                {cta?.title || "Learn More"}
              </ThemeButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeAreSteels;
