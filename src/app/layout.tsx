import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  BrandIntroLoader,
  CustomCursor,
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion";
import { SITE_CONFIG } from "@/lib/brand";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — International Education Consultancy & Cost Estimator`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  keywords: [
    "Study Quest",
    "Chitwan education consultancy",
    "Nepal education consultancy",
    "study abroad from Nepal",
    "student living cost estimator",
    "study in Australia",
    "study in New Zealand",
    "study in UK",
    "study in USA",
    "study in Europe",
    "study in Germany",
    "study in France",
    "study in Finland",
    "study in Ireland",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} — International Education Consultancy`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-sq-white text-sq-navy">
        <MotionProvider>
          <BrandIntroLoader />
          <ScrollProgressBar />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
