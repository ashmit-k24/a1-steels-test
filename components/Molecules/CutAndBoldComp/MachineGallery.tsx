import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

interface MachineGalleryImageItem {
  image: {
    url: string;
    title?: string;
    alt?: string;
  };
}

interface MachineGalleryACF {
  heading?: string;
  gallery_image?: MachineGalleryImageItem[];
}

interface ACFFields {
  machine_gallery?: MachineGalleryACF;
  [key: string]: unknown;
}

interface MachineGalleryProps {
  data: {
    acf?: ACFFields;
  };
}

const MachineGallery: React.FC<MachineGalleryProps> = ({ data }) => {
  const acf = data?.acf;
  const machineGallery = acf?.machine_gallery;

  if (
    !machineGallery ||
    !machineGallery.gallery_image ||
    machineGallery.gallery_image.length === 0
  ) {
    return null;
  }

  const heading = machineGallery.heading || "Machine gallery";
  const images = machineGallery.gallery_image;

  const renderImg = (index: number, className: string) => {
    const item = images[index];
    if (!item) return null;

    const { url, alt, title } = item.image;

    return (
      <Image
        src={url}
        height={400}
        width={300}
        alt={alt || title || `Machine image ${index + 1}`}
        className={className}
      />
    );
  };

  return (
    <section className="MachineGallery sec_padding bg-[#F7F7F7]">
      <h2 className="section-title-h2 uppercase text-center">{heading}</h2>

      <div className="mt-20 md:pb-20 flex w-full">
        <Marquee
          speed={80}
          pauseOnHover={true}
          gradient={true}
          autoFill={true}
          className="!items-start"
        >
          {/* Column 1 */}
          <div className="flex flex-col gap-5 w-[230px] md:w-[296px]">
            <div className="row flex flex-col gap-5">
              <div className="item group relative overflow-hidden flex flex-col rounded-[24px] w-[230px] md:w-[296px] h-[170px] md:h-[397px] transition-transform duration-700 ease-in-out">
                {renderImg(0, "object-cover w-full h-full")}
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col w-[230px] md:w-[296px] h-[134px] md:h-[239px]">
                {renderImg(1, "object-cover w-full h-full")}
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-5 w-[243px] md:w-[367px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col  w-[243px] h-[134px] md:w-[367px] md:h-[209px]">
                {renderImg(2, "object-cover rounded-[24px] w-full h-full")}
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col  w-[243px] h-[184px] md:w-[367px] md:h-[268px]">
                {renderImg(3, "object-cover rounded-[24px] w-full h-full")}
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-5 w-[243px] md:w-[324px]">
            <div className="row flex flex-col gap-5 items-start">
              <div className="item group transition-all flex relative  rounded-[24px] overflow-hidden flex-col justify-end w-[243px] h-[134px] md:w-[324px] md:h-[400px]">
                {renderImg(4, "rounded-[24px] object-cover w-full h-full")}
              </div>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-5 w-[250px] md:w-[324px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative  rounded-[24px] overflow-hidden flex-col justify-end w-[250px] md:w-[324px] h-[259px] md:h-[209px]">
                {renderImg(5, "object-cover w-full h-full")}
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col justify-end w-[250px] md:w-[324px] h-[134px] md:h-[217px]">
                {renderImg(6, "object-cover w-full h-full")}
              </div>
            </div>
          </div>

          {/* Column 5 */}
          <div className="flex gap-5 w-[243px] md:w-[324px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative  rounded-[24px]  overflow-hidden flex-col justify-end w-[243px] md:w-[324px] h-[153px] md:h-[209px]">
                {renderImg(7, "object-cover w-full h-full")}
              </div>

              <div className="item group transition-all flex relative  rounded-[24px]  overflow-hidden flex-col justify-end w-[243px] md:w-[324px] h-[177px] md:h-[424px]">
                {renderImg(8, "object-cover w-full h-full")}
              </div>
            </div>
          </div>
        </Marquee>
      </div>
    </section>
  );
};

export default MachineGallery;
