import type { PortfolioData } from "@/types/content";

export function buildKnowledgeText(data: PortfolioData) {
  const parts = [
    `Profile: ${data.profile.name}, ${data.profile.role}. ${data.profile.summary}`,
    `Availability: ${data.profile.availability}. Contact: ${data.contact.email}. Location: ${data.contact.location}.`,
    `Skills: ${data.skills.map((skill) => `${skill.name} (${skill.category})`).join(", ")}.`,
    `Projects: ${data.projects
      .map(
        (project) =>
          `${project.title}: ${project.description}. Technologies: ${project.technologies.join(", ")}. Results: ${project.metrics
            .map((metric) => `${metric.label} ${metric.value}`)
            .join(", ")}`
      )
      .join("\n")}`,
    `Experience: ${data.experiences
      .map(
        (experience) =>
          `${experience.role} at ${experience.company} (${experience.start}-${experience.end}): ${experience.summary}`
      )
      .join("\n")}`,
    `Knowledge: ${data.chatbotKnowledge
      .map((item) => `${item.topic}: ${item.content}`)
      .join("\n")}`
  ];

  return parts.join("\n\n");
}

export function searchPortfolioData(data: PortfolioData, query: string) {
  const normalized = query.toLowerCase();
  const buckets = [
    ...data.projects.map((project) => ({
      type: "project",
      title: project.title,
      text: [
        project.title,
        project.description,
        project.longDescription,
        project.category,
        ...project.technologies,
        ...project.tags,
        ...project.challenges,
        ...project.solutions
      ].join(" ")
    })),
    ...data.skills.map((skill) => ({
      type: "skill",
      title: skill.name,
      text: `${skill.name} ${skill.category}`
    })),
    ...data.experiences.map((experience) => ({
      type: "experience",
      title: experience.company,
      text: `${experience.role} ${experience.company} ${experience.summary} ${experience.achievements.join(" ")}`
    })),
    ...data.chatbotKnowledge.map((item) => ({
      type: "knowledge",
      title: item.topic,
      text: `${item.topic} ${item.content} ${item.tags.join(" ")}`
    }))
  ];

  return buckets
    .map((bucket) => ({
      ...bucket,
      score: normalized
        .split(/\s+/)
        .filter((term) => term.length > 2 && bucket.text.toLowerCase().includes(term))
        .length
    }))
    .filter((bucket) => bucket.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
