import type { Metadata } from "next";
import { person } from "@/content";

// Set these by hand when a page's content changes: search engines only trust
// a sitemap date that moves when the page does.
export const updated = { home: "2026-12-23", athena: "2026-12-23", echo: "2026-12-23" };

export const url = (path: string) => new URL(path, person.site).href;

const personId = url("/#person");
const siteId = url("/#website");

type Card = { title: string; description: string; path: string; image: { url: string; width: number; height: number; alt: string } };

// Next merges metadata shallowly, so each page states its whole link preview.
export function card({ title, description, path, image }: Card): Metadata {
  return {
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: person.name, images: [image], type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const homeLd = (description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": siteId, url: url("/"), name: person.name, inLanguage: "en", publisher: { "@id": personId } },
    {
      "@type": "ProfilePage",
      "@id": url("/#profile"),
      url: url("/"),
      name: person.name,
      isPartOf: { "@id": siteId },
      dateModified: updated.home,
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: person.name,
      givenName: "Sayantan",
      familyName: "Chatterjee",
      url: url("/"),
      image: url("/sayantan.jpg"),
      jobTitle: person.title,
      description,
      worksFor: { "@type": "Organization", name: person.company, url: "https://clevertap.com" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "West Bengal University of Technology" },
      address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
      knowsAbout: ["Customer success", "Customer retention", "Enterprise account management", "Artificial intelligence", "Voice AI"],
      sameAs: [person.linkedin, person.github],
    },
  ],
});

type App = { name: string; path: string; description: string; image: string; os: string; category: string; repo: string; extra?: object };

export const appLd = ({ name, path, description, image, os, category, repo, extra }: App) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": url(`${path}#app`),
      name,
      url: url(path),
      description,
      image: url(image),
      operatingSystem: os,
      applicationCategory: category,
      sameAs: repo,
      author: { "@type": "Person", "@id": personId, name: person.name, url: url("/") },
      ...extra,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: person.name, item: url("/") },
        { "@type": "ListItem", position: 2, name, item: url(path) },
      ],
    },
  ],
});
