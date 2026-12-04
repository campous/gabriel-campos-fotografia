import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Sidebar } from "@/components/Sidebar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteProtection } from "@/components/SiteProtection";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
  themeColor: "#080808",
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
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="site-shell antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteProtection />
        <Sidebar />
        <div className="page-main">{children}</div>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
