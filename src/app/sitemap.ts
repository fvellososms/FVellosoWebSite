import type { MetadataRoute } from "next";

const base = "https://www.fvelloso.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/sobre`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/orcamento`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.9,
    },
    ...[
      "/servicos",
      "/saude-mental",
      "/saude-mental/planos",
      "/nrs",
      "/centro-educacional",
      "/centro-educacional/seguranca",
      "/centro-educacional/saude",
      "/centro-educacional/prevencao",
      "/centro-educacional/riscos",
      "/centro-educacional/epis",
      "/centro-educacional/gestao",
      "/centro-educacional/legislacao",
    ].map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
