import { PointerLight } from "@/components/PointerLight";
import { SiteGuide } from "@/components/SiteGuide";
import { BrandLoader } from "@/components/BrandLoader";
import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { COMPANY, SITE_URL } from "@/lib/site-data";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Tagveda | Hardware Integration, Software & AI",
    template: "%s | Tagveda",
  },
  description:
    "Tagveda connects cameras, scanners and sensors to custom software, websites, mobile apps and AI dashboards in Navi Mumbai.",
  keywords: [
    "Tagveda",
    "IT services in Navi Mumbai",
    "web development company in Navi Mumbai",
    "custom web application development",
    "AI solutions",
    "software development services",
    "IT and ITES India",
  ],
  authors: [{ name: COMPANY.ceo }, { name: COMPANY.cto }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/logo.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: COMPANY.name,
    title: "Tagveda | Hardware Integration, Software & AI",
    description:
      "Hardware, software and AI from one engineering partner in Navi Mumbai.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Tagveda Emblem",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Tagveda | Hardware Integration, Software & AI",
    description:
      "Tagveda builds connected hardware and software systems, mobile apps and AI tools.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description:
    "Hardware integration, custom web and mobile applications, backend systems and AI solutions.",
  founder: [
    {
      "@type": "Person",
      name: COMPANY.ceo,
      jobTitle: "CEO",
    },
    {
      "@type": "Person",
      name: COMPANY.cto,
      jobTitle: "CTO",
    },
  ],
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: COMPANY.location.city,
    addressRegion: COMPANY.location.state,
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  knowsAbout: [
    "IT Services",
    "Web Application Development",
    "Mobile Application Development",
    "Custom Software Development",
    "Artificial Intelligence Solutions",
    "Computer Vision",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#172334] selection:bg-[#D3AF3E]/25 selection:text-[#0A2342]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BrandLoader intro />
        <Header />
        <PointerLight />
        <main id="content" className="flex-1 min-w-0">
          {children}
        </main>
        <Footer />
        <SiteGuide />
      </body>
    </html>
  );
}
