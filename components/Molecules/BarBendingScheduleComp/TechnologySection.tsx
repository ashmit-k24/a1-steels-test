import { IMAGE_URLS } from "@/constants/images.constants";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";

interface TechnologySectionProps {
  data: {
    acf: {
      powered_by_technology?: {
        heading?: string;
        description?: string;
        image?: {
          url: string;
          alt?: string;
          title?: string;
        };
      };
    };
  };
}

const TechnologySection: React.FC<TechnologySectionProps> = ({ data }) => {
  const section = data?.acf?.powered_by_technology;
  if (!section) return null;

  const { heading = "", description = "", image } = section;

  return (
    <section className="TechnologySection bg-[#F7F7F7] sec_padding">
      <div className="container flex flex-col md:flex-row items-center gap-4 lg:gap-8">
        {/* Text content */}
        <div className="md:w-1/2 ">
          {heading && (
            <h2 className="section-title-h2 mb-4  text-center">
              {heading || ""}
            </h2>
          )}

          {description && (
            <div
              className="text-[18px] w-full xl:w-10/12 mx-auto text-center"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
            />
          )}
        </div>

        {/* Image */}
        <div className="md:w-1/2 relative">
          {image?.url && (
            <Image
              src={image.url || IMAGE_URLS.PLACEHOLDER}
              width={400}
              height={400}
              alt={image.alt || image.title || "Technology Image"}
              className="rounded-xl w-full h-auto"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
