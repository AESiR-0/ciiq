import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Cyber Intel IQ Ventures - Cybersecurity Training & Intelligence",
  description: "Advancing Threat Intelligence and Blue Team skills through practical cybersecurity education, training, and mentorship programs.",
  keywords: ["cybersecurity", "threat intelligence", "blue team", "training", "mentorship", "certification", "verification"],
  authors: [{ name: "Cyber Intel IQ Ventures" }],
  creator: "Cyber Intel IQ Ventures",
  publisher: "Cyber Intel IQ Ventures",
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
    url: "https://cyberinteliqventures.com",
    title: "Cyber Intel IQ Ventures - Cybersecurity Training & Intelligence",
    description: "Advancing Threat Intelligence and Blue Team skills through practical cybersecurity education, training, and mentorship programs.",
    siteName: "Cyber Intel IQ Ventures",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Intel IQ Ventures - Cybersecurity Training & Intelligence",
    description: "Advancing Threat Intelligence and Blue Team skills through practical cybersecurity education, training, and mentorship programs.",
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
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
