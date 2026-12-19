import { cn } from "@/lib/utils";

interface StudioInitialsAvatarProps {
  initials: string;
  className?: string;
  size?: "sm" | "md";
}

function StudioInitialsAvatar({
  initials,
  className,
  size = "sm",
}: StudioInitialsAvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-sans font-medium",
        size === "md"
          ? "size-10 text-xs leading-4 tracking-[0.2px]"
          : "size-7 text-xs leading-[14px]",
        className,
      )}
    >
      {initials}
    </div>
  );
}

StudioInitialsAvatar.displayName = "StudioInitialsAvatar";

export { StudioInitialsAvatar };
