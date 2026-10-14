import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./themes.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SiteSettingsProvider } from "@/components/SiteSettings";
import { SITE_SETTINGS_BOOTSTRAP } from "@/components/site-settings-bootstrap";
import InquiryDrawer from "@/components/InquiryDrawer";
import { brandFor, siteConfig } from "@/config/site.config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0d0f",
};

const brand = brandFor("en");
const description = `${brand.fullName} provides construction management and general contracting, with experience since ${brand.establishedYear}.`;
export const metadata: Metadata = {
  title: `${brand.fullName} | Since ${brand.establishedYear}`,
  description:
    description,
  applicationName: brand.fullName,
  openGraph: {
    title: brand.fullName,
    description:
      `Construction management and general contracting. Experts since ${siteConfig.brand.establishedYear}.`,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: brand.fullName,
    description:
      `Construction management and general contracting. Experts since ${siteConfig.brand.establishedYear}.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: SITE_SETTINGS_BOOTSTRAP }} /></head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SiteSettingsProvider><SmoothScroll>
          <InquiryDrawer>{children}</InquiryDrawer>
        </SmoothScroll></SiteSettingsProvider>
      </body>
    </html>
  );
}
