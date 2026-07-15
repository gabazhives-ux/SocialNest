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
  title: "SocialNest | SMM Reseller Panel & Digital Accounts Store",
  description: "Boost your social media presence with automated growth services, manual OPay deposits, and a secure social accounts marketplace.",
  keywords: ["SMM panel", "Social Media Marketing", "Buy followers", "Buy likes", "Instagram accounts", "OPay payment", "Nigeria SMM"],
  openGraph: {
    title: "SocialNest | Premium SMM Panel",
    description: "Purchase high-quality SMM services and digital social accounts instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-navy text-slate-100 selection:bg-brand-emerald selection:text-brand-navy-dark">
        {children}
      </body>
    </html>
  );
}
