"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SocialButton = React.forwardRef<HTMLButtonElement, SocialButtonProps>(
  ({ icon, children, className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "flex w-full cursor-pointer items-center justify-center gap-3",
          "rounded-lg border border-slate-300 bg-white px-4 py-2.5",
          "text-sm font-semibold text-slate-700",
          "transition-all duration-200",
          "hover:bg-slate-50 hover:shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-40",
          className,
        )}
        {...props}
      >
        <span className="flex size-5 shrink-0 items-center justify-center">
          {icon}
        </span>
        {children}
      </button>
    );
  },
);

SocialButton.displayName = "SocialButton";

export { SocialButton };
export type { SocialButtonProps };
