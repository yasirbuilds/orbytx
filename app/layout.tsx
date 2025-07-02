import type { Metadata } from "next";
import "./globals.css";
import { ScrollProvider } from "./context/ScrollContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { AOSInit } from "./components/animations/aos";

export const metadata: Metadata = {
  title: "Orbytx - Built to Execute, Structured to Scale | Web2, Web3 & AI Development",
  description:
    "Orbytx delivers integrated execution across marketing, development, influencer strategy, and content production. Your execution partner for Web2, Web3, and AI projects with 200+ KOLs network and 50+ successful projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollProvider>
          <AOSInit />
          <Header />
          {children}
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
