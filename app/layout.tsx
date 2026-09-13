import type { Metadata, Viewport } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1116" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://khansaheem.dev"),
  title: "KHAN SAHEEM | Full Stack Developer & AI/ML Enthusiast",
  description:
    "Professional portfolio of KHAN SAHEEM showcasing full-stack development, AI/ML projects, software engineering experience, and technical skills.",
  authors: [{ name: "KHAN SAHEEM" }],
  keywords: [
    "Khan Saheem",
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Software Engineer",
    "Computer Engineering",
    "Next.js Developer",
    "FastAPI",
    "SafeServe",
    "AgentGuard AI",
    "Portfolio",
  ],
  creator: "KHAN SAHEEM",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://khansaheem.dev",
    title: "KHAN SAHEEM | Full Stack Developer & AI/ML Enthusiast",
    description:
      "Professional portfolio of KHAN SAHEEM showcasing full-stack development, AI/ML projects, software engineering experience, and technical skills.",
    siteName: "Khan Saheem Portfolio",
    images: [
      {
        url: "/images/safeserve.jpg",
        width: 1200,
        height: 630,
        alt: "Khan Saheem - Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KHAN SAHEEM | Full Stack Developer & AI/ML Enthusiast",
    description:
      "Professional portfolio of KHAN SAHEEM showcasing full-stack development, AI/ML projects, software engineering experience, and technical skills.",
    images: ["/images/safeserve.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#fcfbfa] dark:bg-[#0e1116] text-neutral-900 dark:text-[#f0f3f6] transition-colors duration-300 antialiased selection:bg-amber-600 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
