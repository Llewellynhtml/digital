import React from "react";
import SectionWrapper from "./SectionWrapper";
import SmartImage from "./SmartImage";

const ProductReveal: React.FC = () => {
  // Image Sources Strategy
  // Optimized: Use w800 for slightly faster load than w1000, still high res enough
  const images = [
    "/images/digital_product_masterclass_bundle.png", // 1. Local (Ideal)
    "https://drive.google.com/thumbnail?id=1g3LjhfCgCJYT0rYdpjqCIJBSSVAh7v73&sz=w800", // 2. Drive (Optimized Size)
    "https://placehold.co/800x600/3d4447/e88b35/png?text=Digital+Product+Masterclass" // 3. Fallback
  ];

  return (
    <div className="bg-brand-dark py-12 md:py-16">
      <SectionWrapper>
        <div className="text-center">
          <h3 className="text-white font-heading text-2xl md:text-3xl mb-4">
            Introducing
          </h3>
          <h1 className="text-brand-bg font-heading text-5xl md:text-7xl mb-8">
            Digital Product Masterclass
          </h1>

          <div className="flex justify-center">
            <div className="relative group w-full max-w-[600px] flex items-center justify-center">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-brand-yellow rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

              {/* Image Container with Smart Loading */}
              {/* Enforce aspect ratio to prevent jumpiness (CLS) */}
              <div className="relative w-full bg-gray-800 rounded-lg overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[16/10]">
                <SmartImage 
                    srcs={images}
                    alt="Digital Product Masterclass Bundle"
                    containerClassName="w-full h-full"
                    className="object-cover transform hover:scale-105 transition-transform duration-500"
                    priority={true} // It's a main reveal, load eagerly
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default ProductReveal;