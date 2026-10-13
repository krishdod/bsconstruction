import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./themes.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SiteSettingsProvider } from "@/components/SiteSettings";
import { SITE_SETTINGS_BOOTSTRAP } from "@/components/site-settings-bootstrap";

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

export const metadata: Metadata = {
  title: "Bhagwandas & Sons Construction | Since 1997",
  description:
    "Bhagwandas & Sons Construction provides construction management and general contracting, with experience since 1997.",
  applicationName: "Bhagwandas & Sons Construction",
  openGraph: {
    title: "Bhagwandas & Sons Construction",
    description:
      "Construction management and general contracting. Experts since 1997.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Bhagwandas & Sons Construction",
    description:
      "Construction management and general contracting. Experts since 1997.",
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
          {children}
        </SmoothScroll></SiteSettingsProvider>
      </body>
    </html>
  );
}
