import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import NewsletterModal from "@/components/NewsletterModal";

export const metadata: Metadata = {
  title: "Arcadia - Kuwait's Leading High-End Furniture Retailer",
  description: "Established in 1999, Arcadia has been Kuwait's leading high-end furniture retailer. Luxury living items, inspiring design ideas and carefully selected pieces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-arcadia-white min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16 pb-16 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileNav />
        <NewsletterModal />
      </body>
    </html>
  );
}
