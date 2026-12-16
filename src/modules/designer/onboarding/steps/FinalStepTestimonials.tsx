"use client";

import { Typography } from "@/components/ui";

const testimonials = [
  {
    quote:
      "The Pro Badge paid for itself in the first week. I landed a $5k contract simply because the client felt secure seeing my verified status.",
    name: "Alex Rivera",
    role: "UX Architect",
  },
  {
    quote:
      "Being part of the Integrated Pro network gives our agency access to homeowner leads we wouldn't find anywhere else.",
    name: "Sarah Chen",
    role: "Interior Designer",
  },
];

export function FinalStepTestimonials() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.name}
          className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-white p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-slate-200 text-sm font-bold text-slate-600">
              {testimonial.name.charAt(0)}
            </div>
            <div className="flex flex-col">
              <Typography variant="bodySmallBold" color="default">
                {testimonial.name}
              </Typography>
              <Typography variant="caption" color="primary">
                {testimonial.role}
              </Typography>
            </div>
          </div>
          <Typography variant="bodySmall" color="muted" className="italic">
            &ldquo;{testimonial.quote}&rdquo;
          </Typography>
        </div>
      ))}
    </div>
  );
}
