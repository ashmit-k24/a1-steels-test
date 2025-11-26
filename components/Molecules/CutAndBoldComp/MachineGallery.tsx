import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

export default function MachineGallery() {
  return (
    <section className="MachineGallery sec_padding bg-[#F7F7F7]">
      <h2 className="section-title-h2 uppercase text-center">
        Machine gallery
      </h2>

      <div className=" mt-20 md:pb-20 flex w-full ">
        <Marquee
          speed={80}
          pauseOnHover={true}
          gradient={true}
          autoFill={true}
          className=""
        >
          <div className="flex flex-col gap-5 w-[230px] md:w-[296px]">
            <div className="row flex flex-col gap-5">
              <div className="item group relative overflow-hidden flex flex-col rounded-[24px] w-[230px] md:w-[296px] h-[170px] md:h-[397px] transition-transform duration-700 ease-in-out">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col w-[230px] md:w-[296px] h-[134px] md:h-[239px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 w-[243px] md:w-[367px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col  w-[243px] h-[134px] md:w-[367px] md:h-[209px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover rounded-[24px] w-full h-full"
                />
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col  w-[243px] h-[184px] md:w-[367px] md:h-[268px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover rounded-[24px] w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 w-[243px] md:w-[324px]">
            <div className="row flex flex-col gap-5 items-start">
              <div className="item group transition-all flex relative  rounded-[24px] overflow-hidden flex-col justify-end w-[243px] h-[134px] md:w-[324px] md:h-[400px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-2.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="rounded-[24px] object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 w-[250px] md:w-[324px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative  rounded-[24px] overflow-hidden flex-col justify-end w-[250px] md:w-[324px] h-[259px] md:h-[209px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="item group transition-all flex relative rounded-[24px] overflow-hidden flex-col justify-end w-[250px] md:w-[324px] h-[134px] md:h-[217px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-5 w-[243px] md:w-[324px]">
            <div className="row flex flex-col gap-5">
              <div className="item group transition-all flex relative  rounded-[24px]  overflow-hidden flex-col justify-end w-[243px] md:w-[324px] h-[153px] md:h-[209px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="item group transition-all flex relative  rounded-[24px]  overflow-hidden flex-col justify-end w-[243px] md:w-[324px] h-[177px] md:h-[424px]">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/gallery-1.webp"
                  height={400}
                  width={300}
                  alt=""
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </Marquee>
      </div>
    </section>
  );
}
