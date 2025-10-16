import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function OurPartner() {
  return (
    <section className="OurPartner sec_padding !pt-0">
      <div className="container">
        <h2 className="section-title-h2 uppercase text-center">
          Official channel partner
        </h2>

        <div className="w-full mt-12">
          <Marquee speed={60} pauseOnHover gradient autoFill>
            <div className="marqee-wrapper flex gap-5 md:gap-4 py-5">
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Mercy-corps.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/2-scale.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/ifc.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/loacker.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Organic-cotton.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
              <div className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px]  bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Twiga.png"
                  alt=""
                  width={162}
                  height={55}
                  className="w-full h-[55px] object-contain"
                />
              </div>
            </div>
          </Marquee>
        </div>
      </div>
    </section>
  );
}
