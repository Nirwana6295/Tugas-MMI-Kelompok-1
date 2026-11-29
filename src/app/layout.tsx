import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MMI Geografi Kelas X SMA — Dinamika Geosfer | SMAN 1 Mejayan",
  description:
    "Multimedia Interaktif Pembelajaran Geografi Kelas X SMA Negeri 1 Mejayan. Integrasi Materi 6 Sfera, Video YouTube Tersemat, Audio Narasi, Peta Tematik & Asesmen Kognitif C4.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#020611] text-white flex flex-col font-sans overflow-x-clip">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
