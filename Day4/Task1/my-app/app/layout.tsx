
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth App",
  description: "Responsive authentication app with protected navigation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
