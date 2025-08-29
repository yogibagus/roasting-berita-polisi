import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RoastProvider } from "@/contexts/RoastContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Footer } from "@/components/Footer";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Roasting Berita Polisi - Roasting Berita Kepolisian Indonesia",
  description: "Roasting berita terkini seputar kepolisian Indonesia dari berbagai sumber terpercaya",
  keywords: "roasting berita polisi, kepolisian indonesia, berita nasional, polisi, kritik sosial",
  authors: [{ name: "Roasting Berita Polisi App" }],
  openGraph: {
    title: "Roasting Berita Polisi - Roasting Berita Kepolisian Indonesia",
    description: "Roasting berita terkini seputar kepolisian Indonesia dari berbagai sumber terpercaya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <RoastProvider>
            {children}
            <Footer />
            <Analytics />
          </RoastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
