import type { Metadata } from "next";
import { Archivo_Black, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amr Khaled | Full Stack Developer",
  description:
    "Full Stack Developer (MERN) based in Cairo, Egypt. Passionate about building scalable, high-performance web apps with clean UI and seamless UX.",
};

import { Toaster } from "sonner";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body
        className={`${inter.variable} ${archivoBlack.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <div className="noise-overlay"></div>
        <Preloader />
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster position="bottom-right" theme="dark" richColors />
      </body>
    </html>
  );
}
