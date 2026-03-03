import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Skin Laser & Dental Care | Dr. Abhinav Dewel – Kashipur",
  description:
    "Advanced Skin Laser & Dental Care in Kashipur by Dr. Abhinav Dewel. Multispeciality Clinic & Implant Centre offering Dental Implants, Root Canal, Skin Laser Treatments, Cosmetic Dentistry and more.",
  keywords:
    "dental clinic Kashipur, skin laser treatment Kashipur, Dr Abhinav Dewel, dental implants, root canal Kashipur, cosmetic dentistry Uttarakhand",
  openGraph: {
    title: "Skin Laser & Dental Care | Dr. Abhinav Dewel",
    description:
      "Safe. Painless. Modern Technology. Trusted Care. Visit us at SDM Court Road, Kashipur.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#0ea5e9" />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
