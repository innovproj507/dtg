import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICIOS } from "@/lib/servicios";

// Fecha fija: actualízala cuando cambie el contenido de la página.
const LAST_UPDATE = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: LAST_UPDATE,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE.url}/media/banner-historia.jpg`, `${SITE.url}/media/panama.jpg`, `${SITE.url}/media/zsk.jpg`],
    },
    ...SERVICIOS.map((s) => ({
      url: `${SITE.url}/servicios/${s.slug}`,
      lastModified: LAST_UPDATE,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE.url}${s.imagen}`],
    })),
    { url: `${SITE.url}/privacidad`, lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/enlaces`, lastModified: LAST_UPDATE, changeFrequency: "yearly", priority: 0.3 },
  ];
}
