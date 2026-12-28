import type { MetadataRoute } from "next";
import { data } from "@/lib/data";

export const dynamic = "force-static";
const BASE = "https://pgyr-capacitytw.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/specialty/", "/specialty/pgy/", "/want/", "/sources/", "/reports/",
    ...Object.keys(data.specialties).map((s) => `/specialty/${s}/`),
    ...data.hospitals.map((h) => `/hospital/${h.slug}/`),
  ];
  return paths.map((p) => ({ url: BASE + p }));
}
