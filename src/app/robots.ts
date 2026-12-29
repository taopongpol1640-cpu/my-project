import type { MetadataRoute } from "next";
import { channel } from "./channel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${channel.siteUrl}/sitemap.xml`,
  };
}
