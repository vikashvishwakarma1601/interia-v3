import type { ReactNode } from "react";

import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { Toaster } from "sonner";

import { AuthHydrator } from "@/components/shared/auth-hydrator/AuthHydrator";
import { SiteFooter } from "@/components/shared/footer/SiteFooter";
import { cn } from "@/lib/utils";

import "@/app/globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Interia",
    template: "%s | Interia",
  },
  description:
    "Interior design marketplace for finding designers and architects.",
};

export const viewport: Viewport = {
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        instrumentSans.variable,
        instrumentSerif.variable,
        instrumentSans.className,
      )}
    >
      <link
        rel="preload"
        href="/fonts/material-symbols-outlined.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <body className="flex min-h-full flex-col">
        <AuthHydrator />
        {children}
        <Toaster richColors position="top-center" />
        <SiteFooter />
      </body>
    </html>
  );
}
