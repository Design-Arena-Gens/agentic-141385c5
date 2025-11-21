import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Kling Studio | Create Cinematic AI Videos",
  description:
    "Kling Studio is an interactive hub highlighting Kling AI video generation workflows, prompt recipes, and creative showcases.",
  openGraph: {
    title: "Kling Studio | Create Cinematic AI Videos",
    description:
      "Browse prompt recipes, storyboards, and tutorials to create cinematic AI videos with Kling.",
    url: "https://agentic-141385c5.vercel.app",
    siteName: "Kling Studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kling Studio"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kling Studio | Create Cinematic AI Videos",
    description:
      "Kling Studio curates workflows, prompt recipes, and creative showcases for ByteDance's Kling model.",
    images: ["/og-image.png"]
  },
  metadataBase: new URL("https://agentic-141385c5.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
