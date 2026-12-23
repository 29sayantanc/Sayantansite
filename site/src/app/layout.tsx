import type { Metadata, Viewport } from "next";
import { description, person } from "@/content";
import { fonts } from "./fonts";
import "./globals.css";

const title = "Sayantan Chatterjee: customer success by day, AI builder by evening";

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: person.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Portrait of Sayantan Chatterjee drawn in horizontal lines on yellow" }],
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffc414", colorScheme: "light" };

const ld = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: person.site,
  jobTitle: person.title,
  worksFor: { "@type": "Organization", name: person.company },
  description,
  image: `${person.site}/sayantan.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: [person.linkedin, person.github],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fonts} data-sky="day" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
