import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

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
  title: site.seo.title,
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
  themeColor: "#faf9f6",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.brand.fullName,
      jobTitle: "Fotógrafo Profissional",
      url: site.url,
      sameAs: site.instagram.map((ig) => ig.url),
      knowsAbout: [
        "Fotografia de eventos",
        "Fotografia de aniversários",
        "Fotografia infantil",
        "Fotografia corporativa",
        "Ensaios fotográficos",
        "Fotografia esportiva",
      ],
    },
    {
      "@type": "ProfessionalService",
      name: site.brand.fullName,
      url: site.url,
      description: site.seo.description,
      image: `${site.url}/opengraph-image`,
      priceRange: "$$",
      areaServed: { "@type": "Country", name: "Brasil" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${site.whatsapp.number}`,
        contactType: "customer service",
        availableLanguage: "Portuguese",
      },
    },
    {
      "@type": "WebSite",
      name: site.brand.fullName,
      url: site.url,
      inLanguage: "pt-BR",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}