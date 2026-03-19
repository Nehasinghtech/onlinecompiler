import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Online Compiler",
  description: "Next.js + TypeScript online compiler with MongoDB run history"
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
