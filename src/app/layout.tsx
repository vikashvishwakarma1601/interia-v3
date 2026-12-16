import type { ReactNode } from "react";

import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { SWRConfig } from "swr";
import { Toaster } from "sonner";

import { Footer } from "@/components/shared/footer";
import { getTeamForUser, getUser } from "@/lib/db/queries";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/providers/QueryProvider";

import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "Interia",
    template: "%s | Interia",
  },
  description: "Interior design marketplace with team billing and dashboards",
};

export const viewport: Viewport = {
  maximumScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const [user, team] = await Promise.all([getUser(), getTeamForUser()]);

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        manrope.variable,
        manrope.className,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <QueryProvider>
          <SWRConfig
            value={{
              fallback: {
                "/api/user": user,
                "/api/team": team,
              },
            }}
          >
            {children}
          </SWRConfig>
        </QueryProvider>
        <Toaster richColors position="top-center" />
        <Footer />
      </body>
    </html>
  );
}