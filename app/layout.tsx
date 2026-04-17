import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Bikrant Portfolio",
    template: "%s | Bikrant Portfolio",
  },
  description:
    "A design-forward developer portfolio built with Next.js, focused on thoughtful product work and MDX-authored project stories.",
  openGraph: {
    title: "Bikrant Portfolio",
    description:
      "A design-forward developer portfolio built with Next.js and structured for rich project storytelling.",
    siteName: "Bikrant Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bikrant Portfolio",
    description:
      "A design-forward developer portfolio built with Next.js and structured for rich project storytelling.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} bg-background font-body text-foreground antialiased`}
      >
        <div className="relative min-h-screen bg-background">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(54,85,208,0.1),_transparent_30%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(32,36,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(32,36,42,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
