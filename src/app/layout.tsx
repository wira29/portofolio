import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";
import CustomCursor from "@/components/shared/CustomCursor";
import ScrollProgress from "@/components/shared/ScrollProgress";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BackToTop from "@/components/shared/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Wira | Mobile, Fullstack & IoT Developer",
    template: "%s | Wira",
  },
  description: "Portfolio of Wira, a specialized developer in Flutter, Laravel, Next.js, and industrial IoT systems. Turning complex problems into elegant digital experiences.",
  keywords: ["Mobile Developer", "Fullstack Developer", "IoT Enthusiast", "Flutter", "Laravel", "Next.js", "Portfolio"],
  authors: [{ name: "Wira" }],
  creator: "Wira",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wira.dev",
    title: "Wira | Mobile, Fullstack & IoT Developer",
    description: "Immersive portfolio of Wira, showcasing expertise in modern web and mobile engineering.",
    siteName: "Wira Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wira | Mobile, Fullstack & IoT Developer",
    description: "Immersive portfolio of Wira, showcasing expertise in modern web and mobile engineering.",
    creator: "@wira",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased font-sans bg-background text-text-primary`}
        suppressHydrationWarning
      >
        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
