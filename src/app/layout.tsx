import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOLT — UNLEASH YOUR ENERGY",
  description:
    "Immersive 3D energy drink and cold beverage experience. Meet the next generation of flavour.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full bg-[#080A0B] text-[#F3F2ED] font-sans selection:bg-[#B5FF32] selection:text-[#080A0B]">
        {children}
      </body>
    </html>
  );
}
