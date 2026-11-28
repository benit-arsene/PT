import {
  cvProjectOrder,
  profile,
  projects,
  skillGroups,
} from "./portfolio";

/**
 * Adapter over the central portfolio data.
 *
 * CVDocument.tsx consumes `cvData` directly and must keep receiving the same
 * shape. Project wording, ordering and destinations that differed from the
 * website at the time of consolidation are preserved here explicitly.
 */

const cvSkills = Object.fromEntries(
  skillGroups.map((group) => [
    group.title,
    group.cvExcluded
      ? group.skills.filter((skill) => !group.cvExcluded?.includes(skill))
      : group.skills,
  ])
) as Record<string, readonly string[]>;

const cvProjects = cvProjectOrder.map((slug) => {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`Unknown CV project slug: ${slug}`);
  }

  return {
    title: project.title,
    description: project.cvDescription ?? project.description,
    tech: project.tags,
    link: project.cvHref ?? project.href,
  };
});

export const cvData = {
  name: profile.name,
  title: profile.title,
  location: profile.location,
  email: profile.email,
  phone: profile.phone,
  github: profile.github,
  summary: profile.summary,
  education: profile.education,
  skills: cvSkills,
  projects: cvProjects,
};
