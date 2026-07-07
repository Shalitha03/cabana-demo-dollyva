import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const nordinSlab = localFont({
  src: [
    {
      path: "../../public/fonts/NordinSlab.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/NordinSlab-Outline.otf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-nordin",
});

export const metadata: Metadata = {
  title: "Hanthana Cabana | Escape to the Edge of Nature",
  description: "A private, luxury cabana experience designed for absolute tranquility. Nestled in the scenic Hanthana hills of Kandy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${nordinSlab.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#f8f7f4] text-[#222222] font-sans selection:bg-[#ebdcc9] selection:text-[#152a1e]">
        {children}
      </body>
    </html>
  );
}
