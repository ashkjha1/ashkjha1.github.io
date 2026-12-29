import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [""].map((path) => ({
    url: `https://ashkjha1.github.io${path}`,
  }));
}
