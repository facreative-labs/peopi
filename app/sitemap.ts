import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/report", "/privacy", "/terms"].map((path) => ({
    url: "https://peopi.com" + path,
  }));
}
