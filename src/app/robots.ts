import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { maintenance } from "@/lib/maintenance";

export default function robots(): MetadataRoute.Robots {
  if (maintenance) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      host: site.domain,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
    ],
    sitemap: `${site.domain}/sitemap.xml`,
    host: site.domain,
  };
}
