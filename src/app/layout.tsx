import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Sweet Bites Bakery",
  description: "Order fresh cakes from home. Simple, fast, and local.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.className} bg-amber-50 text-amber-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
