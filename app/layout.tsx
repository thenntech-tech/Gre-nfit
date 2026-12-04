import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gre'nfit | Non-woven bags, thermal rolls and bagasse tableware",
    template: "%s | Gre'nfit",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Gre'nfit | Non-woven bags, thermal rolls and bagasse tableware",
    description: site.description,
    images: [{ url: "/images/grenfit-logo-original.jpeg", width: 1600, height: 1599, alt: "Gre'nfit logo" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#bea27d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
