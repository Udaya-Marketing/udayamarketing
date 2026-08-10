import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "UDAYA MARKETING | Digital Marketing Agency",
  description: "UDAYA MARKETING helps ambitious businesses grow through digital strategy, social media, performance marketing, SEO, branding and creative solutions. Grow with Purpose.",
  metadataBase: new URL("https://udayamarketing.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "UDAYA MARKETING | Digital Marketing Agency",
    description: "Strategy, creativity and performance marketing designed to turn attention into meaningful business growth.",
    url: "https://udayamarketing.com",
    siteName: "UDAYA MARKETING",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Udaya Marketing Logo"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "UDAYA MARKETING | Digital Marketing Agency",
    description: "Strategy, creativity and performance marketing designed to turn attention into meaningful business growth.",
    images: ["/logo.png"]
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-[88px] bg-offwhite text-primary">
        {/* Google Analytics GA4 tracking (G-2RL59WZ1ZR) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2RL59WZ1ZR"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2RL59WZ1ZR');
          `}
        </Script>

        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
