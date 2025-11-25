import Image from "next/image";
import React from "react";

export default function ProductSpecifications() {
  // 🔥 Dynamic list of spec images (modify anytime)
  const specImages = [
    "https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Spec-1.png",
    "https://webominds.xyz/a1steels/wp-content/uploads/2025/11/spec-2.png",
    "https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Spec-1.png",
    "https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Spec-1.png",
    "https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Spec-1.png",
  ];

  return (
    <section className="ProductSpecifications sec_padding">
      <div className="container">
        <h2 className="section-title-h2 text-center">Product specifications</h2>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mt-14 gap-6">
          {specImages.map((src, idx) => (
            <div className="grid-item" key={idx}>
              <Image
                src={src}
                alt={`spec-${idx}`}
                width={175}
                height={144}
                className="h-auto w-auto object-contain mx-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
