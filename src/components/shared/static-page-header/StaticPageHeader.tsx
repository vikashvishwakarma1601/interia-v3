import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { STATIC_PAGE_HEADER } from "@/components/shared/static-page-header/constants";
import { Typography } from "@/components/ui";

interface StaticPageHeaderProps {
  className?: string;
}

function StaticPageHeader({ className }: StaticPageHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex h-24 w-full max-w-4xl items-center justify-between px-6 lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={STATIC_PAGE_HEADER.logoSrc}
            alt=""
            width={28}
            height={28}
            aria-hidden
          />
          <Typography
            as="span"
            variant="headline3"
            className="text-foreground"
          >
            Interia
          </Typography>
        </Link>

        <Typography
          asChild
          variant="bodySmallMedium"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <Link href={STATIC_PAGE_HEADER.returnHref}>
            {STATIC_PAGE_HEADER.returnLabel}
          </Link>
        </Typography>
      </div>
    </header>
  );
}

StaticPageHeader.displayName = "StaticPageHeader";

export { StaticPageHeader };
