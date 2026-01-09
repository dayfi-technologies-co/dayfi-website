import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PropsWithChildren, ReactNode } from "react";
import { RouteProgress } from "@/components/shared/router-progress";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Dayfi - Send Money Across Africa Instantly",
  description: "Dayfi makes cross-border payments in Africa fast, affordable, and accessible. Send money, swap currencies, and manage multiple wallets with ease.",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Dayfi - Send Money Across Africa Instantly",
    description: "Dayfi makes cross-border payments in Africa fast, affordable, and accessible.",
    siteName: "Dayfi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dayfi - Send Money Across Africa Instantly",
    description: "Dayfi makes cross-border payments in Africa fast, affordable, and accessible.",
  },
};

type Props = {
  modal: ReactNode;
};

export default function RootLayout({
  children,
  modal,
}: PropsWithChildren<Props>) {
  return (
    <html lang="en">
      <body
      // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <RouteProgress />
        {children}
        {modal}
      </body>
    </html>
  );
}
