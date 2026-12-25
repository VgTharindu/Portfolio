import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { site } from "@/data/content";

const desc = "VG Tharindu Sampath — Software Engineering undergraduate at SLIATE, Sri Lanka. Specializing in Java, Flutter, Web Development, and Mobile Apps. Open to internships and collaborations.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "VG Tharindu Sampath | Software Engineer & IT Undergraduate | Sri Lanka", template: `%s | ${site.short}` },
  description: desc,
  keywords: ["Tharindu Sampath", "software engineer", "Sri Lanka", "Java developer", "Next.js", "portfolio", "SLIATE"],
  verification: { google: "oSicZdgMijuExzE4pqUIXB-My5kPp7Va0zoti-0Lbv0" },
  icons: { icon: "/cropped_circle_image.png" },
  alternates: { canonical: "/" },
  openGraph: { title: `${site.name} | Software Engineer`, description: desc, url: site.url, siteName: site.short, type: "website", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: `${site.name} | Software Engineer`, description: desc, images: ["/og-image.png"] },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url,
  jobTitle: "Software Engineer Intern", email: "vgtharindu165@gmail.com", worksFor: { "@type": "Organization", name: "Rightmo Web Solutions (PVT) LTD" },
  sameAs: [site.github, site.linkedin],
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
