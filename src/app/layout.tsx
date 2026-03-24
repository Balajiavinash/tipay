import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const viewport: Viewport = {
  themeColor: "#0F4C81",
};

export const metadata: Metadata = {
  title: "Tippay | Tap-to-Tip",
  description: "Tap. Appreciate. Reward. Instant tipping platform.",
  manifest: "/manifest.json"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-tippay-white text-tippay-navy">{children}</body>
    </html>
  );
}
