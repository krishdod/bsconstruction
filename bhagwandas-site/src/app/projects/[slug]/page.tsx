import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectStory from "@/components/ProjectStory";
import { brandFor } from "@/config/site.config";
import { getProjectStory, projectStories } from "@/lib/projectStories";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectStories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = getProjectStory(slug);
  if (!story) notFound();
  const title = `${story.copy.en.title} · Concept study | ${brandFor("en").name}`;
  const description = `${story.copy.en.introduction} An illustrative design study, not a completed company project.`;
  return { title, description, openGraph: { title, description, type: "article" }, twitter: { card: "summary", title, description } };
}

export default async function ProjectStoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getProjectStory(slug);
  if (!story) notFound();
  const next = projectStories[(projectStories.findIndex((entry) => entry.slug === slug) + 1) % projectStories.length];
  return <ProjectStory story={story} nextStory={{ slug: next.slug, title: { en: next.copy.en.title, hi: next.copy.hi.title } }} />;
}
