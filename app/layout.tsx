import type { Metadata } from "next";
import { Inter, Playfair_Display, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyConsultationCTA } from "@/components/layout/StickyConsultationCTA";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Barlow Condensed — matches the bold condensed sans-serif used in the logo
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.investtrustam.com"),
  title: {
    default: "Invest Trust Asset Management | Capital Preservation & Institutional Investing",
    template: "%s | Invest Trust Asset Management",
  },
  description:
    "Invest Trust Asset Management is a disciplined investment firm focused on capital preservation, risk-adjusted returns, and long-term value creation for institutions and sophisticated investors.",
  keywords: [
    "asset management",
    "investment management",
    "wealth management",
    "institutional investing",
    "capital preservation",
    "fixed income",
    "portfolio management",
    "family office",
    "pension fund",
    "high net worth",
  ],
  authors: [{ name: "Invest Trust Asset Management" }],
  creator: "Invest Trust Asset Management",
  publisher: "Invest Trust Asset Management",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.investtrustam.com",
    siteName: "Invest Trust Asset Management",
    title: "Invest Trust Asset Management | Capital Preservation & Institutional Investing",
    description:
      "Disciplined investment management focused on capital preservation, risk-adjusted returns, and long-term value creation.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Invest Trust Asset Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invest Trust Asset Management",
    description:
      "Disciplined investment management focused on capital preservation and risk-adjusted returns.",
    images: ["/og-image.jpg"],
  },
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
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "FinancialService"],
  name: "Invest Trust Asset Management",
  url: "https://www.investtrustam.com",
  logo: "https://www.investtrustam.com/logo.svg",
  description:
    "Invest Trust Asset Management is an independent investment management firm committed to delivering sustainable, risk-managed returns.",
  serviceType: "Asset Management",
  areaServed: "Worldwide",
  email: "info@invest-trustltd.com",
  telephone: "+2349088971301",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7a Babatunde Jose Street, off Ademola Adetokunbo Street",
    addressLocality: "Victoria Island",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+2349088971301",
    email: "info@invest-trustltd.com",
    availableLanguage: "English",
  },
  sameAs: [
    "https://invest-trustltd.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${barlow.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyConsultationCTA />
        </ThemeProvider>
      </body>
    </html>
  );
}
