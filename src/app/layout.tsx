import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";

import { AppShell } from "@/components/layout/app-shell";
import { SiteFooter } from "@/components/layout/site-footer";
import { RootProviders } from "@/components/providers/root-providers";
import { siteConfig } from "@/config/site";
import { getPortfolioData } from "@/lib/content/get-portfolio-data";
import { personJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.owner} - ${siteConfig.name}`,
    template: `%s - ${siteConfig.owner}`
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  publisher: siteConfig.owner,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.owner} - ${siteConfig.name}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.owner} portfolio preview`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.owner} - ${siteConfig.name}`,
    description: siteConfig.description,
    images: ["/og.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg"
  },
  manifest: "/site.webmanifest"
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060812" },
    { media: "(prefers-color-scheme: light)", color: "#f9f7f1" }
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const data = await getPortfolioData();
  const jsonLd = [personJsonLd(data), websiteJsonLd(data)];

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <RootProviders>
          <AppShell data={data}>
            <main className="relative z-10 min-h-screen pt-16">{children}</main>
            <SiteFooter contact={data.contact} />
          </AppShell>
        </RootProviders>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
