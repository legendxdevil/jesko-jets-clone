import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-body" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Jesko Jets — Private Aviation Worldwide",
  description:
    "Over 5,000 missions. 150+ countries. Private jet charter engineered for distinction.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${cormorant.variable}`}>
      <body className="bg-bg text-white-pure font-body antialiased">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
