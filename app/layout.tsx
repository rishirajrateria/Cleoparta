import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bagel_Fat_One, Figtree } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Bagel_Fat_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Cat Grooming and Behaviour Help Toronto | Cleopawtra", template: "%s | Cleopawtra" },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined },
};
export const viewport: Viewport = { themeColor: "#ffb3cf" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-CA" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
