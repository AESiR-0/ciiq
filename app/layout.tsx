import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cyber Intel IQ - Certificate Verification Platform",
  description: "Verify your cybersecurity certificates with Cyber Intel IQ. Secure, reliable, and trusted by professionals worldwide.",
  keywords: ["cybersecurity", "certificates", "verification", "education", "training"],
  authors: [{ name: "Cyber Intel IQ" }],
  creator: "Cyber Intel IQ",
  publisher: "Cyber Intel IQ",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ciiq.com",
    title: "Cyber Intel IQ - Certificate Verification Platform",
    description: "Verify your cybersecurity certificates with Cyber Intel IQ. Secure, reliable, and trusted by professionals worldwide.",
    siteName: "Cyber Intel IQ",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Intel IQ - Certificate Verification Platform",
    description: "Verify your cybersecurity certificates with Cyber Intel IQ. Secure, reliable, and trusted by professionals worldwide.",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
