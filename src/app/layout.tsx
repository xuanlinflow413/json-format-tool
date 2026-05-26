import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JSON Formatter Online - Free JSON Beautifier & Validator",
  description:
    "Free online JSON formatter, beautifier, validator, and minifier. Format, validate, escape, and download JSON instantly in your browser.",
  keywords: [
    "JSON formatter",
    "JSON beautifier",
    "JSON validator",
    "JSON minifier",
    "online JSON tool",
    "format JSON",
    "pretty print JSON",
  ],
  openGraph: {
    title: "JSON Formatter Online - Free JSON Beautifier & Validator",
    description:
      "Free online JSON formatter, beautifier, validator, and minifier. Format, validate, escape, and download JSON instantly in your browser.",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
