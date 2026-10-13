import { z } from "zod";
import { fallbackProjects, fallbackProcess } from "./fallbackContent";

export type ProjectStudy = { title: string; label: string; image: string; alt: string; position?: string };
export type ProcessChapter = { number: string; label: string; title: string; description: string; details: string[]; image: string; alt: string };
export type SiteContent = { projects: ProjectStudy[]; process: ProcessChapter[] };

const localImages = new Set(["/about-1.webp", "/about-2.webp", "/project-1.webp", "/project-2.webp", "/imagery/structural-construction.webp", "/imagery/concrete-detail.webp", "/imagery/warm-interior.webp", "/imagery/drafting-plans.webp"]);
const text = (maximum: number) => z.string().trim().min(1).max(maximum);

export function parseSiteContent(value: unknown, projectId: string, dataset: string): SiteContent | null {
  const image = text(1000).refine((path) => {
    if (localImages.has(path)) return true;
    try {
      const url = new URL(path);
      return url.protocol === "https:" && url.hostname === "cdn.sanity.io" && !url.username && !url.password && !url.port && url.pathname.startsWith(`/images/${projectId}/${dataset}/`);
    } catch { return false; }
  });
  const schema = z.object({
    projects: z.array(z.object({ title: text(80), label: text(80), image, alt: text(240), position: z.string().regex(/^\d{1,3}% \d{1,3}%$/).optional() })).min(1).max(6),
    process: z.array(z.object({ number: z.string().regex(/^0[1-3]$/), label: text(80), title: text(80), description: text(300), details: z.array(text(80)).min(1).max(3), image, alt: text(240) })).length(3),
  });
  const result = schema.safeParse(value);
  if (!result.success) return null;
  return { ...result.data, process: result.data.process.map((chapter, index) => ({ ...chapter, number: `0${index + 1}` })) };
}

type Options = { projectId?: string; dataset?: string; fetcher?: typeof fetch };
export async function getSiteContent(options: Options = {}): Promise<SiteContent> {
  const fallback = { projects: fallbackProjects, process: fallbackProcess };
  const projectId = options.projectId ?? process.env.SANITY_PROJECT_ID;
  const dataset = options.dataset ?? process.env.SANITY_DATASET ?? "production";
  if (!projectId || !/^[a-z0-9]{1,32}$/.test(projectId) || !/^[a-zA-Z0-9_-]{1,64}$/.test(dataset)) return fallback;
  const query = `{"projects": *[_type == "projectStudy"] | order(order asc) {title,label,"image":image.asset->url,alt,position}, "process": *[_type == "processChapter"] | order(order asc) {number,label,title,description,details,"image":image.asset->url,alt}}`;
  const url = new URL(`https://${projectId}.apicdn.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await (options.fetcher ?? fetch)(url, { signal: controller.signal, redirect: "error", cache: "force-cache" });
    if (!response.ok) return fallback;
    const body: unknown = await response.json();
    if (!body || typeof body !== "object" || !("result" in body)) return fallback;
    return parseSiteContent(body.result, projectId, dataset) ?? fallback;
  } catch {
    console.warn("CMS content unavailable; using the bundled content.");
    return fallback;
  } finally { clearTimeout(timeout); }
}
