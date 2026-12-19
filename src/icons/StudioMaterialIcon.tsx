import { cn } from "@/lib/utils";

interface StudioMaterialIconProps {
  name: string;
  className?: string;
}

function StudioMaterialIcon({ name, className }: StudioMaterialIconProps) {
  return (
    <span
      className={cn("material-symbols-outlined shrink-0", className)}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

StudioMaterialIcon.displayName = "StudioMaterialIcon";

export { StudioMaterialIcon };
