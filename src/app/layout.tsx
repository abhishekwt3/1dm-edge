import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home - 1DM | Specialty Coffee for Everyone",
  description:
    "EST. 2019. 4 cities. 10 outlets. Specialty coffee for everyone by 1DM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
