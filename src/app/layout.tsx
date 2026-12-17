import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = "https://marcela-santos-terapeuta.vercel.app";

export const viewport: Viewport = {
  themeColor: "#121016",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Marcela dos Santos • Parapsicóloga Clínica & Terapeuta Integrativa em Blumenau - SC",
  description:
    "Parapsicologia clínica (IPC), regressão terapêutica, abordagem psicossomática, numerologia, radiestesia e Shamballa. Atendimento presencial em Blumenau - SC e online. Nota 4,9 no Google.",
  keywords: [
    "parapsicóloga Blumenau",
    "terapeuta integrativa Blumenau",
    "regressão terapêutica",
    "abordagem psicossomática",
    "numerologia",
    "radiestesia",
    "Shamballa",
    "terapia online",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Marcela dos Santos • Parapsicóloga Clínica & Terapeuta Integrativa",
    description:
      "Transformando conflitos internos em mais clareza, equilíbrio emocional e leveza no dia a dia. Presencial em Blumenau - SC e online.",
    url: SITE_URL,
    siteName: "Marcela Santos Terapeuta",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/hero-desktop.jpg", width: 1920, height: 1080, alt: "Espaço terapêutico acolhedor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcela dos Santos • Parapsicóloga & Terapeuta Integrativa",
    images: ["/images/hero-desktop.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthAndBeautyBusiness", "LocalBusiness"],
  name: "Marcela dos Santos • Parapsicóloga Clínica & Terapeuta Integrativa",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  telephone: "+55 47 99235-2537",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Otto Mordhorst, 63 – Itoupava Norte",
    addressLocality: "Blumenau",
    addressRegion: "SC",
    postalCode: "89053-610",
    addressCountry: "BR",
  },
  areaServed: [{ "@type": "City", name: "Blumenau" }, "Online"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "17", bestRating: "5" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "18:00", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "17:00" },
  ],
  sameAs: [
    "https://www.instagram.com/terapeuta__marcela_santos/",
    "https://www.instagram.com/parapsicologa__marcela_santos/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
