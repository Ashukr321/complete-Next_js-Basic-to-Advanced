import type { MetadataRoute } from "next";
import { docUrl, getContent } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${SITE.url}/`, priority: 1 },
        ...getContent().docs.map((doc) => ({ url: SITE.url + docUrl(doc) })),
    ];
}
