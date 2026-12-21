import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairSerif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const SITE_URL = "https://gaizkarajabi.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammad Naufal Gaizka Rajabi — Portfolio",
    template: "%s | Naufal Gaizka",
  },
  description:
    "IT Support, Data Operations & Full-Stack Web Developer. Membangun sistem manajemen properti interaktif dan aplikasi operasional.",
  keywords: [
    "Muhammad Naufal Gaizka Rajabi",
    "Naufal Gaizka",
    "Full-Stack Web Developer",
    "IT Support",
    "Data Operations",
    "Next.js",
    "TypeScript",
    "Supabase",
    "MikroTik MTCNA",
    "Estate Management",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Naufal Gaizka",
    locale: "id_ID",
    title: "Muhammad Naufal Gaizka Rajabi — Portfolio",
    description:
      "IT Support, Data Operations & Full-Stack Web Developer. Membangun sistem manajemen properti interaktif dan aplikasi operasional.",
    images: [
      {
        url: "/foto1.png",
        alt: "Muhammad Naufal Gaizka Rajabi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Naufal Gaizka Rajabi — Portfolio",
    description:
      "IT Support, Data Operations & Full-Stack Web Developer. Membangun sistem manajemen properti interaktif dan aplikasi operasional.",
    images: ["/foto1.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairSerif.variable} h-full antialiased dark`}
    >
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#080b12] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}