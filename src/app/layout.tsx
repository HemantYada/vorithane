import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import PreLoader from "@/components/PreLoader";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "VORITHANE | Old Money Clothing",
  description: "Quiet luxury. Disciplined presence. Built to frame the room.",
  keywords: ["old money clothing", "quiet luxury", "luxury fashion", "timeless style"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PreLoader />
        <CustomCursor />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
