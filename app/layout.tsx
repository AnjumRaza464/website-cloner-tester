import type { Metadata } from "next";
import { Montserrat, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ConditionalFooter from "@/components/ConditionalFooter";
import ClientEnhancements from "@/components/ClientEnhancements";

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

const SITE_DESC =
  "UniKyn — an AI-native venture studio. Best creative solutions, bold concepts and brands built for the future.";

export const metadata: Metadata = {
  metadataBase: new URL("https://unikyn.com"),
  title: {
    default: "UniKyn | Where unicorns are born",
    template: "%s | UniKyn",
  },
  description: SITE_DESC,
  keywords: [
    "venture studio",
    "AI",
    "branding",
    "creative agency",
    "web design",
    "UniKyn",
  ],
  openGraph: {
    title: "UniKyn | Where unicorns are born",
    description: SITE_DESC,
    url: "https://unikyn.com",
    siteName: "UniKyn",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UniKyn | Where unicorns are born",
    description: SITE_DESC,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${robotoMono.variable} h-full font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <Header />
        <main className="flex-1">{children}</main>
        <ConditionalFooter />
        <ClientEnhancements />
        <div className="grain-global" aria-hidden />
      </body>
    </html>
  );
}
