import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import SpaceBackground from "@/components/SpaceBackground";

export const metadata: Metadata = {
  title: {
    default: "Qamar Portfolio — Web Developer",
    template: "%s | Qamar Portfolio"
  },
  description: "Qamar — Professional Web Developer specializing in WordPress, Shopify, Framer, Webflow & custom Next.js websites. 3+ years of experience building high-performance websites.",
  keywords: ["web developer", "wordpress developer", "shopify developer", "framer", "webflow", "nextjs", "pakistan"],
  authors: [{ name: "Qamar" }],
  creator: "Qamar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://qamarportfolio.com",
    title: "Qamar Portfolio — Web Developer",
    description: "Professional Web Developer — WordPress, Shopify, Framer, Webflow & Next.js",
    siteName: "Qamar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qamar Portfolio — Web Developer",
    description: "Professional Web Developer — WordPress, Shopify, Framer, Webflow & Next.js",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          <div className="grain" />
          <SpaceBackground />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}