import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "700"]
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  title: "Samuli Pekkanen | UIAMG Mountain Guide",
  description:
    "Premium mountain guiding and alpine courses with UIAMG-certified guide Samuli Pekkanen.",
  applicationName: "Samuli Pekkanen UIAMG"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} bg-background font-body text-text`}>
        {children}
      </body>
    </html>
  );
}
