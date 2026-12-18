import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingBadge } from "@/components/FloatingBadge";
import { BackToTop } from "@/components/BackToTop";
import { profile } from "@/data/profile";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.links.portfolio),
  title: {
    default: profile.siteTitle,
    template: `%s | ${profile.name}`,
  },
  description: profile.siteDescription,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.links.portfolio }],
  keywords: [
    profile.name,
    "Laravel Developer",
    "PHP Developer",
    "Backend Developer",
    ".NET Developer",
    "ASP.NET Core Developer",
    "C# Developer",
    "RESTful API Development",
    "MySQL",
    "SQL Server",
    "Multi-Tenant Applications",
    "Software Developer Pakistan",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  themeColor: profile.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Keep the manifest in the head when route metadata is streamed. */}
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className="relative flex min-h-screen flex-col overflow-x-clip bg-bg font-sans text-text antialiased">
        <ThemeProvider>
          <AnimatedBackground />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <FloatingBadge />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
