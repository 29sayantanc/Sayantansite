import type { Metadata, Viewport } from "next";
import { description, person } from "@/content";
import { card } from "@/seo";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: { default: "Sayantan Chatterjee | Customer Success & AI at CleverTap", template: `%s | ${person.name}` },
  ...card({
    title: "Sayantan Chatterjee: customer success by day, AI builder by evening",
    description,
    path: "/",
    image: { url: "/og-image.png", width: 1200, height: 630, alt: "Portrait of Sayantan Chatterjee drawn in horizontal lines on yellow" },
  }),
  authors: [{ name: person.name, url: person.site }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export const viewport: Viewport = { themeColor: "#ffc414", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fonts} data-sky="day" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
