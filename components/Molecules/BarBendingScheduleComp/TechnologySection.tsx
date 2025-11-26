import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

// Technology Section
const TechnologySection: React.FC = () => {
  return (
    <section style={{ backgroundColor: "#F7F7F7" }} className="py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        {/* Text content */}
        <div className="md:w-1/2 text-center md:text-left flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-wide mb-4">
            POWERED BY TECHNOLOGY
          </h2>
          <p className="text-[18px] w-11/12 text-center">
            A1 Steel365 integrates AutoCAD, Revit & BIM for digital precision.
            BBS data is directly fed into our machines for flawless execution.
          </p>
        </div>

        {/* Image with overlay icons */}
        <div className="md:w-1/2 relative">
          <Image
            src={IMAGE_URLS.POWERED_BY_TECHNOLOGY}
            width={400}
            height={400}
            alt="Technology"
            className="rounded-xl w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export { TechnologySection };
