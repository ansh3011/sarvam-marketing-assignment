import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sarvam Hero Lab",
  description: "Experimental React hero sandbox using Sarvam-style assets."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
