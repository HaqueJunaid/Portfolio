
import type { Metadata } from "next";
import {
  Alatsi,
  Instrument_Sans,
  Jersey_10,
  Red_Hat_Mono,
  Shadows_Into_Light,
} from "next/font/google";

import "./globals.css";
import Footer from "./components/Footer";
import MotionProvider from "./components/MotionProvider";
import Navbar from "./components/Navbar";
import PencilCanvas from "./components/PencilCanvas";
import Preloader from "./components/Preloader";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "./constants";

const AlatsiFont = Alatsi({
  variable: "--font-alatsi",
  weight: "400",
  subsets: ["latin"],
});

const RedHatMono = Red_Hat_Mono({
  variable: "--font-red-mono",
  weight: "500",
  subsets: ["latin"],
});

const InstrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const Jersey10 = Jersey_10({
  variable: "--font-jersey-10",
  weight: "400",
  subsets: ["latin"],
});

const ShadowsIntoLight = Shadows_Into_Light({
  variable: "--font-shadows-into-light",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${AlatsiFont.variable} ${InstrumentSans.variable} ${RedHatMono.variable} ${Jersey10.variable} ${ShadowsIntoLight.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans">
        <MotionProvider>
          <Preloader />
          <Navbar />
          {/* Ruled Background */}
          <div
            className="fixed inset-0 -z-10 pointer-events-none opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 30px, #e0dddc 31px, transparent 32px)",
            }}
          />

          {children}
          <Footer />
          <PencilCanvas />
        </MotionProvider>

      </body>
    </html>
  );
}
