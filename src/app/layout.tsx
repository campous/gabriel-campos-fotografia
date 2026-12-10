import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Sidebar } from "@/components/Sidebar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteProtection } from "@/components/SiteProtection";

// Instrument Serif (OFL) nos títulos, com caixa alta e itálico;
// Mrs Saint Delafield (OFL) na assinatura e em detalhes manuscritos;
// Manrope (OFL) no texto corrido.
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const signature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s | ${site.brand.fullName}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: site.url,
    siteName: site.brand.fullName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2230",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#business`,
      name: site.brand.fullName,
      url: site.url,
      description: site.seo.description,
      telephone: `+${site.whatsapp.number}`,
      email: site.email.address,
      image: `${site.url}/images/web/hero/hero.jpg`,
      priceRange: "$$",
      areaServed: "Sergipe, Brasil",
      sameAs: site.instagram.map((ig) => ig.url),
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.brand.name,
      jobTitle: "Fotógrafo",
      url: site.url,
      sameAs: site.instagram.map((ig) => ig.url),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.brand.fullName,
      description: site.seo.description,
      inLanguage: "pt-BR",
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${instrument.variable} ${signature.variable} ${manrope.variable}`}>
      <body className="site-shell grain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteProtection />
        <Sidebar />
        <div className="page-main">{children}</div>
        <WhatsAppFloat />
        <SmoothScroll />
      </body>
    </html>
  );
}
