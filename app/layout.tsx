import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elias — Web Designer & Front-end Developer",
  description: "He crafts responsive websites where technologies meet creativity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#1a1a2e] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
