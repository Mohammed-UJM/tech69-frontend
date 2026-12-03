import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Script from "next/script";
import ScrollToTop from "@/utils/ScrollToTop";
import CallBar from "@/components/CallBar";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tech69 | Réparation téléphone, console et PC à Lyon 9 (Vaise)",
  description:
    "Réparation de téléphones, tablettes, consoles (PS5) et ordinateurs à Lyon 9 (Vaise). Dans la journée, 6 mois de garantie. Appelez le 07 83 96 32 79.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11297926408"
          strategy="afterInteractive"
        ></Script>
        <Script
          id="google-ads"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11297926408');
            `,
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col pb-20 md:pb-0`}
      >
        <Navbar />
        <main className="flex-1">
          <ScrollToTop />
          {children}
        </main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
