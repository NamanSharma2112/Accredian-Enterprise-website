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
  title: "Accredian Enterprise | Upskill Workforce in AI, Data & Product",
  description:
    "Transform your tech workforce with customized enterprise learning tracks in Generative AI, LLMs, Data Engineering, and Product Leadership. Taught by industry experts.",
  keywords: [
    "Corporate Upskilling",
    "Enterprise AI Training",
    "Generative AI Bootcamps",
    "Data Science Enterprise",
    "Accredian Enterprise",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
