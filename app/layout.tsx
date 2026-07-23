import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Chatbot from "./Homepage/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "N. Mohamed Fazil — Data Analyst Portfolio",
  description:
    "Portfolio of N. Mohamed Fazil, an aspiring Data Analyst skilled in Python, SQL, Power BI, Tableau, and data storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* AI chatbot widget — appears on every page */}
        <Chatbot />
      </body>
    </html>
  );
}
