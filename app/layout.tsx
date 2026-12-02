import type { Metadata } from "next";
import { Montserrat, Roboto_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/Header";
import ConditionalFooter from "@/components/ConditionalFooter";
import ClientEnhancements from "@/components/ClientEnhancements";
import { SITE, getBaseUrl } from "@/lib/site";

// same fonts as artisticshelter.com: Montserrat (headings/UI) + Roboto Mono (body copy)
const montserrat = Montserrat({
  variable: "--font-mont",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-rmono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_DESC = SITE.description;

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: SITE.title,
    template: "%s | UniKyn",
  },
  description: SITE_DESC,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  keywords: [
    "venture studio",
    "AI venture studio",
    "branding agency",
    "creative agency",
    "web design",
    "product design",
    "startup studio",
    "UniKyn",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: SITE.title,
    description: SITE_DESC,
    url: "/",
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE_DESC,
    creator: SITE.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const base = getBaseUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: SITE.name,
        url: base,
        description: SITE.description,
        logo: `${base}/unikyn-logo.png`,
        sameAs: [
          "https://www.linkedin.com/company/unikyn/",
          "https://web.facebook.com/unikynofficial",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: SITE.name,
        description: SITE.description,
        publisher: { "@id": `${base}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${robotoMono.variable} h-full font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <ConditionalFooter />
        <ClientEnhancements />
        <div className="grain-global" aria-hidden />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
