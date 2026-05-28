import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/ui/Header";

export const metadata: Metadata = {
  title: "Painter · Studio",
  description: "An editorial AI studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full bg-[#f3efe7] text-[#1a1a1a]">
        <Header />
        <div className="pl-16 md:pl-20">{children}</div>
      </body>
    </html>
  );
}
