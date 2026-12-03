import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kompas Gen Z · Kuiz Interaktif Islam & Isu Semasa (FPQS USIM)",
  description:
    "Kuiz interaktif 3D mengenai pengaruh pempengaruh media sosial, wacana liberalisme serta konflik nilai moden dan tradisional dalam kalangan Generasi Z di Malaysia — Ahli Kumpulan 6, FPQS USIM.",
  openGraph: {
    title: "Kompas Gen Z · Scroll Tanpa Sedar, atau Teguh Berkompas?",
    description:
      "Uji kompas digital anda dalam 1 minit! Berdasarkan rujukan pakar Dr. Juliyana & Dr. Ahmad Sanusi Azmi (FPQS USIM).",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#040D1B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ms"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
