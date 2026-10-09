import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-zinc-900`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
