"use client";

import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { Button, Input } from "@/components/ui";

interface StudioSearchFieldProps {
  id: string;
  value: string;
  placeholder: string;
  label: string;
  onChange: (value: string) => void;
}

function StudioSearchField({
  id,
  value,
  placeholder,
  label,
  onChange,
}: StudioSearchFieldProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-outline-variant/60 bg-card py-1.5 pr-1.5 pl-4">
      <Input
        appearance="plain"
        id={id}
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-44 border-0 bg-transparent p-0 font-sans text-sm leading-5 text-foreground placeholder:text-muted-foreground focus:ring-0 focus:outline-none sm:w-56"
      />
      <Button
        variant="plain"
        type="button"
        aria-label="Search"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary-hover"
      >
        <StudioMaterialIcon name="search" className="text-[18px]" />
      </Button>
    </div>
  );
}

StudioSearchField.displayName = "StudioSearchField";

export { StudioSearchField };
