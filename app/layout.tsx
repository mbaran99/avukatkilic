import type { Metadata } from "next";
import { Marcellus, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import businessData from "@/data/business-data.json";

const marcellus = Marcellus({
  subsets: ["latin"],
  variable: "--font-marcellus",
  weight: ["400"],
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-worksans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const { isletme, analitik, hizmetler } = businessData;

const siteUrl = "https://www.erhankilichukuk.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${isletme.adi} | ${isletme.unvan}`,
    template: `%s | ${isletme.adi}`,
  },
  description: isletme.aciklama,
  keywords: [
    "Şanlıurfa avukat",
    "Haliliye avukat",
    "Şanlıurfa boşanma avukatı",
    "Şanlıurfa ceza avukatı",
    "Şanlıurfa kira avukatı",
    "Şanlıurfa gayrimenkul avukatı",
    "Şanlıurfa tazminat avukatı",
    "Erhan Kılıç avukat",
  ],
  authors: [{ name: isletme.adi }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: isletme.adi,
    title: `${isletme.adi} | ${isletme.unvan}`,
    description: isletme.aciklama,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: isletme.adi,
  description: isletme.aciklama,
  telephone: isletme.telefon,
  email: isletme.eposta,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Paşabağı Mahallesi 765. Sokak, Kat:1 No:2",
    addressLocality: "Haliliye",
    addressRegion: "Şanlıurfa",
    postalCode: "63100",
    addressCountry: "TR",
  },
  url: siteUrl,
  areaServed: { "@type": "City", name: "Şanlıurfa" },
  knowsAbout: hizmetler.map((h) => h.baslik),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      className={`${marcellus.variable} ${workSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${analitik.gtm_id}');
          `}
        </Script>
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${analitik.ga4_id}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${analitik.ga4_id}');
          `}
        </Script>
      </head>
      <body className="font-body antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${analitik.gtm_id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
