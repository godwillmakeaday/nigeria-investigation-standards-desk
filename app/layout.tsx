import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nigeria Investigation Standards Desk",
  description:
    "A public-interest legal information platform for criminal investigation literacy, evidence discipline, police-station due process, public infrastructure crime documentation, and lawful accountability in Nigeria.",
  keywords: [
    "Nigeria investigation standards",
    "suspicion vs evidence",
    "police station rights Nigeria",
    "case file quality audit",
    "public infrastructure crime documentation"
  ]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
