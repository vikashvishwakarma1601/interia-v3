import Image from "next/image";

interface StudioPortfolioPhotoProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

function StudioPortfolioPhoto({
  src,
  alt,
  sizes,
  className = "object-cover",
}: StudioPortfolioPhotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized={src.startsWith("blob:") || src.startsWith("data:")}
      className={className}
      sizes={sizes}
    />
  );
}

StudioPortfolioPhoto.displayName = "StudioPortfolioPhoto";

export { StudioPortfolioPhoto };
