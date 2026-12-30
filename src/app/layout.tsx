import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Providers from "@/components/Providers";
import { SERVICES, SITE } from "@/data/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Northline Studio — Digital Product & Web Development Agency",
    template: "%s | Northline Studio",
  },
  description: SITE.description,
  keywords: [
    "digital product agency",
    "web development agency",
    "web design studio",
    "e-commerce development",
    "Shopify Hydrogen agency",
    "SaaS product design",
    "brand identity design",
    "SEO and performance",
    "Next.js development agency",
    "Kannur",
    "Kerala",
    "India",
    "Northline Studio",
  ],
  authors: [{ name: SITE.credit.name, url: SITE.credit.linkedin }],
  creator: SITE.credit.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE.name,
    title: "Northline Studio — We design & build digital products that move business forward.",
    description: SITE.description,
    images: [
      {
        url: "/images/abstract-1.jpg",
        width: 1600,
        height: 1200,
        alt: "Vibrant abstract waves of violet, blue, cyan and amber — Northline Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Northline Studio — Digital Product & Web Development Agency",
    description:
      "A senior digital studio in Kannur, Kerala designing and building websites, stores, SaaS products and brands that move business forward.",
    images: ["/images/abstract-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B14",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: "Northline",
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/icon.svg`,
      },
      image: `${SITE.url}/images/abstract-1.jpg`,
      description: SITE.description,
      slogan: "We design & build digital products that move business forward.",
      foundingDate: "2019",
      founder: {
        "@type": "Person",
        name: "Aisha Rahman",
        jobTitle: "Founder & Design Director",
      },
      email: SITE.email,
      telephone: "+91-98470-12345",
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Bank transfer, UPI",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
        addressLocality: "Kannur",
        addressRegion: "Kerala",
        postalCode: "670001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.8745,
        longitude: 75.3704,
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide (remote)" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:30",
        },
      ],
      sameAs: [SITE.credit.linkedin, SITE.credit.github],
      knowsAbout: SERVICES.map((service) => service.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital product & web services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.summary,
            url: `${SITE.url}/services#${service.slug}`,
          },
          priceCurrency: "INR",
          description: `Starting from ${service.startingPrice}`,
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // Escape "<" to avoid breaking out of the script element.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
