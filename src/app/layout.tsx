import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Head from "next/head";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Neno Pest Control | Professional Pest Control Services in Ahmedabad",
  description: "Professional pest control services in Ahmedabad. Safe, effective, and eco-friendly pest management solutions for homes and businesses. 15+ years of trusted service.",
  keywords: "pest control, pest management, Ahmedabad, professional pest control, eco-friendly pest control, residential pest control, commercial pest control, pest control services",
  authors: [{ name: "Neno Pest Control" }],
  creator: "Neno Pest Control",
  publisher: "Neno Pest Control",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nenopestcontrol.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Neno Pest Control | Professional Pest Control Services in Ahmedabad",
    description: "Professional pest control services in Ahmedabad. Safe, effective, and eco-friendly pest management solutions for homes and businesses. 15+ years of trusted service.",
    url: 'https://nenopestcontrol.com',
    siteName: 'Neno Pest Control',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Neno Pest Control Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Neno Pest Control | Professional Pest Control Services in Ahmedabad",
    description: "Professional pest control services in Ahmedabad. Safe, effective, and eco-friendly pest management solutions for homes and businesses. 15+ years of trusted service.",
    images: ['/og-image.png'],
    creator: '@nenopestcontrol',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification',
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/shortcut-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="canonical" href="https://nenopestcontrol.com" />
        <link rel="alternate" hrefLang="en-IN" href="https://nenopestcontrol.com" />
      </Head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        {/* Sticky WhatsApp Button */}
        <a
          href="https://wa.me/9586861836?text=I%20want%20to%20book%20a%20pest%20control%20service"
          className="fixed z-50 bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center w-14 h-14 transition-all duration-200 border-4 border-white"
          style={{ display: 'inline-flex' }}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book via WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.13.332.202.043.072.043.419-.101.824z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
