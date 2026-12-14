import type { Metadata } from "next";
import { Space_Grotesk, Syne, Bricolage_Grotesque, Spline_Sans_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./cinematic-events.css";
import "./legacy-scroll.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-spline-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NISB",
  description: "NISB — Powering curiosity, igniting innovation. The premier IEEE student branch at National Institute of Engineering, Mysuru. Awarded Region 10 Best Student Chapter.",
  keywords: ["IEEE", "NISB", "NIE Mysuru", "National Institute of Engineering", "Student Branch", "Engineering", "Innovation", "Region 10"],
  icons: {
    icon: "/image.png",
    shortcut: "/image.png",
    apple: "/image.png",
  },
  openGraph: {
    title: "NISB — NIE IEEE STUDENT BRANCH",
    description: "Powering curiosity, igniting innovation. Join the NISB community at NIE Mysuru.",
    type: "website",
    images: ["/image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="cyan"
      className={`${spaceGrotesk.variable} ${syne.variable} ${bricolage.variable} ${splineMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link rel="icon" href="/image.png" type="image/png" />
        <link rel="shortcut icon" href="/image.png" />
        <link rel="apple-touch-icon" href="/image.png" />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://lh3.googleusercontent.com" />
        <link rel="preconnect" href="https://docs.google.com" />
        <link rel="dns-prefetch" href="https://docs.google.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
