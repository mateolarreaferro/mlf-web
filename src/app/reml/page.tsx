import type { Metadata } from "next";
import Talk, { type Item } from "@/components/reml/Talk";
import { getProjects } from "@/lib/projects";
import { CHAPTERS, STILLS } from "@/lib/reml/slides";

export const metadata: Metadata = {
  title: "MIT Responsive Environments meet and greet",
  description: "Mateo Larrea, MIT Responsive Environments meet and greet.",
  robots: { index: false, follow: false },
};

/*
  The talk's records, resolved here: a slug becomes the graph's own project
  (src/lib/reml/slides.ts names them), a record of the talk's own keeps its
  words. The agent-only notes stay on the server.
*/
export default function RemlPresentation() {
  const bySlug = new Map(getProjects().map((p) => [p.slug, { ...p, notes: undefined }]));
  const groups = CHAPTERS.map((c) => ({
    place: c.place,
    years: c.years,
    about: c.about,
    items: c.records.flatMap((r): Item[] => {
      const own = typeof r === "string" ? null : r;
      const found = bySlug.get(own ? (own.project ?? "") : (r as string));
      // A record of the talk's own that opens a project may sit under another
      // period than the project's year, so the year is not shown.
      const project = own && found ? { ...found, year: undefined } : found;
      if (!own && !project) return [];
      return [
        {
          key: own?.title ?? project!.slug,
          title: own?.title ?? project!.name,
          subtitle: own ? (own.subtitle ?? project?.category) : project!.category,
          year: own ? undefined : project!.year,
          cover:
            own?.cover ??
            project?.media.find((m) => m.type === "image")?.src ??
            project?.image ??
            (project ? STILLS[project.slug] : undefined),
          clip: own?.cover ? undefined : project?.media.find((m) => m.type === "clip")?.src,
          project,
          youtube: own?.youtube,
          embed: own?.embed,
          video: own?.video,
        },
      ];
    }),
  }));
  return <Talk groups={groups} />;
}
