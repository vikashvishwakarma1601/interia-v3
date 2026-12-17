import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandLogoTone = "default" | "onDark";

interface BrandLogoProps {
  className?: string;
  tone?: BrandLogoTone;
  priority?: boolean;
}

const LOGO_SRC: Record<BrandLogoTone, string> = {
  default: "/brand/interia-logo.png",
  onDark: "/brand/interia-logo-on-dark.png",
};

function BrandLogo({
  className,
  tone = "default",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src={LOGO_SRC[tone]}
      alt="Interia, The Atelier"
      width={600}
      height={597}
      quality={100}
      priority={priority}
      sizes="256px"
      className={cn("h-16 w-auto", className)}
    />
  );
}

BrandLogo.displayName = "BrandLogo";

export { BrandLogo };
export type { BrandLogoProps, BrandLogoTone };
