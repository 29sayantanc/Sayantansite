import type { MetadataRoute } from "next";
import { updated, url } from "@/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: url("/"), lastModified: updated.home, images: [url("/sayantan.jpg")] },
    { url: url("/athena"), lastModified: updated.athena, images: [url("/media/athena.jpg")] },
    { url: url("/echo"), lastModified: updated.echo, images: [url("/media/echo.jpg")] },
  ];
}
