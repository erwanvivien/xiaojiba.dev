import React from "react";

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

const title = "Erwan Vivien — Product-minded Full-Stack Engineer";
const description =
  "Product-minded full-stack engineer specializing in web performance, browser rendering, media systems, Rust, WebAssembly, and full-stack product development. Based in Paris, open to full-time roles.";

export const metadata: Metadata = {
  metadataBase: new URL("https://xiaojiba.dev"),
  title,
  description,
  authors: [{ name: "Erwan Vivien" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title,
    description,
    url: "https://xiaojiba.dev",
    siteName: "Erwan Vivien",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Erwan Vivien",
  url: "https://xiaojiba.dev",
  jobTitle: "Software Engineer",
  description,
  sameAs: [
    "https://github.com/erwanvivien",
    "https://www.linkedin.com/in/erwan-vivien/",
  ],
};

const RootLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
