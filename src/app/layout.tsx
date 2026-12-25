import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { site } from "@/data/content";
import { title, description, jsonLd } from "@/data/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.short}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: { google: "oSicZdgMijuExzE4pqUIXB-My5kPp7Va0zoti-0Lbv0" },
  icons: { icon: "/icon-192.png", apple: "/apple-icon.png" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title, description, url: "/", siteName: site.name, type: "profile", locale: "en_US",
    firstName: "Tharindu", lastName: "Sampath", username: "vgtharindu",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}, Software Engineer` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-01B95M1YNE" strategy="afterInteractive" />
        <Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-01B95M1YNE');`}</Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
