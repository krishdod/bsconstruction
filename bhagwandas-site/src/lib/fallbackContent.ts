import type { ProjectStudy, ProcessChapter } from "./siteContent";

// Visual studies of construction and materials, without completed-project claims.
export const fallbackProjects: ProjectStudy[] = [
  {
    title: "From the ground up", label: "Construction", image: "/imagery/structural-construction.webp",
    alt: "Crane hook above concrete columns, steel reinforcement and formwork on an active construction site", position: "50% 48%",
    isConcept: true, spec: { scope: "Structure & shell", status: "Illustrative study" },
  },
  {
    title: "Every line matters", label: "Material & structure", image: "/imagery/concrete-detail.webp",
    alt: "Sunlight tracing the edges of a sculptural concrete stair and exposed concrete walls", position: "58% 50%",
    isConcept: true, spec: { scope: "Material & detailing", status: "Illustrative study" },
  },
  {
    title: "Spaces, considered.", label: "Interior finishing", image: "/imagery/warm-interior.webp",
    alt: "Warm timber-lined interior with a pale sofa, dining table and carefully arranged lighting", position: "50% 57%",
    isConcept: true, spec: { scope: "Interior finishing", status: "Illustrative study" },
  },
];

export const fallbackProcess: ProcessChapter[] = [
  {
    number: "01",
    label: "The conversation",
    title: "Understand your vision.",
    description: "Talk through your needs, location and priorities.",
    details: ["Your needs", "Your location", "Your priorities"],
    image: "/about-1.webp",
    alt: "Construction team discussing plans together",
  },
  {
    number: "02",
    label: "The preparation",
    title: "Plan the work.",
    description: "Align the scope, materials and schedule before work begins.",
    details: ["The scope", "The materials", "The schedule"],
    image: "/imagery/drafting-plans.webp",
    alt: "Hands drafting architectural plans beside a ruler and rolled drawings",
  },
  {
    number: "03",
    label: "The construction",
    title: "Build with care.",
    description: "Coordinate the site and stay in touch as the work progresses.",
    details: ["Site coordination", "Careful work", "Clear communication"],
    image: "/project-2.webp",
    alt: "Construction worker beside steel reinforcement",
  },
];
