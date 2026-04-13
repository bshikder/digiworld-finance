import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digiworld.us"),
  title: {
    default: "DigiWorld | Premium Digital Finance Platform",
    template: "%s | DigiWorld",
  },
  description:
    "DigiWorld helps modern teams and ambitious individuals manage cash flow, budgets, savings, and AI-powered planning in one luxury finance workspace.",
  openGraph: {
    title: "DigiWorld | Premium Digital Finance Platform",
    description:
      "A premium fintech dashboard for tracking wealth, automating budgets, and unlocking AI-driven financial clarity.",
    url: "https://digiworld.us",
    siteName: "DigiWorld",
  },
  twitter: {
    card: "summary_large_image",
    title: "DigiWorld | Premium Digital Finance Platform",
    description:
      "Balances, transactions, budgets, savings, investments, and AI-guided financial insights in one premium workspace.",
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
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
