import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import seo from "@/content/seo.json";
import site from "@/content/site.json";
import { getSiteUrl } from "@/lib/seo";
import { organizationSchema } from "@/lib/structured-data";

const manrope = Manrope({ subsets:["latin"], variable:"--font-sans" });
const playfair = Playfair_Display({ subsets:["latin"], variable:"--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: site.browserTitle,
  description: seo.home.description,
  keywords: seo.home.keywords,
  verification: {
    google: "Cprv7S4O1rKq-XzzlMvwsd1wCQgwnxPqQXO0LeI6cB0",
  },
  icons: { icon: site.logo, apple: site.logo },
  openGraph: {
    title: seo.home.title,
    description: seo.home.description,
    images: [{ url: site.logo, width: 1200, height: 630, alt: `${site.name} logo` }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${manrope.variable} ${playfair.variable}`} suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema() }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
