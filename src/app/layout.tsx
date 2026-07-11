import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://10nis.ir";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Atoks — Take Control of Your Financial Journey",
    template: "%s | Atoks",
  },
  description:
    "Atoks is a community-governed finance app that helps you save smarter, spend wiser, and stay in full control of your money — all in one place.",
  keywords: [
    "finance app",
    "personal finance",
    "budgeting",
    "money management",
    "Atoks",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Atoks",
    title: "Atoks — Take Control of Your Financial Journey",
    description:
      "A community-governed finance app that helps you save smarter, spend wiser, and stay in full control of your money.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atoks — Take Control of Your Financial Journey",
    description:
      "A community-governed finance app that helps you save smarter, spend wiser, and stay in full control of your money.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-full flex flex-col bg-white text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
