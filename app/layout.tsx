import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Petar Antic | Software Developer & AI Automation",
  description: "I design and build modern digital solutions to save you time and streamline your business.",
  metadataBase: new URL("https://antic.dev"),
  openGraph: {
    title: "Petar Antic | Software Developer & AI Automation",
    description: "I design and build modern digital solutions to save you time and streamline your business.",
    url: "https://antic.dev",
    siteName: "antic.dev",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Petar Antic Portfolio"
      }
    ]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${urbanist.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
