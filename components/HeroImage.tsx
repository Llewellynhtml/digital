import React, { useState } from "react";

type HeroImageProps = {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
};

const HeroImage: React.FC<HeroImageProps> = ({
  src,
  fallback,
  alt,
  className = "",
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => setImgSrc(fallback)}
      loading="lazy"
    />
  );
};

export default HeroImage;
