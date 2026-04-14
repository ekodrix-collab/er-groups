import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ER GROUPS | Building Legacies Since 1970",
  description:
    "A leading global conglomerate bridging innovation and structural longevity across Construction, Healthcare, Education, and Real Estate. Inspiring Excellence Since 1970.",
  keywords: ["ER Groups", "Construction", "Healthcare", "Education", "Real Estate", "Oil & Gas", "CSR", "Global Conglomerate"],
  authors: [{ name: "ER Groups" }],
  openGraph: {
    title: "ER GROUPS | Building Legacies Since 1970",
    description: "Architectural marvels and structural legacies that have redefined the skyline of nine nations over five decades.",
    url: "https://er-groups.com",
    siteName: "ER Groups",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ER GROUPS | Building Legacies Since 1970",
    description: "A leading global conglomerate — Construction, Healthcare, Education, Real Estate, and more.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cormorant.variable} ${outfit.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        <LenisProvider>
          <ScrollProgress />
          <CustomCursor />
          <Preloader />
          <Navbar />
          <main className="relative z-10 w-full overflow-x-hidden">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
