import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Daniel Isa: Python, TypeScript, AWS, Azure, Terraform, Kubernetes, React, and more.",
  openGraph: {
    title: "Skills — Daniel Isa",
    description:
      "Technical skills of Daniel Isa: Python, TypeScript, AWS, Azure, Terraform, Kubernetes, React, and more.",
  },
  alternates: { canonical: "/skills/" },
};

const categories: { name: string; items: string[] }[] = [
  {
    name: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "Bash", "Groovy", "HCL"],
  },
  {
    name: "Frontend",
    items: ["React", "React Native", "HTML", "CSS", "Tailwind"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Flask", "Spring Boot", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    name: "Testing",
    items: ["Jest", "Vitest", "Cypress", "Pytest", "JUnit", "TDD", "Axe"],
  },
  {
    name: "Infrastructure & Cloud",
    items: ["AWS", "Azure", "Terraform", "AWS CDK", "Kubernetes", "Docker", "Helm", "Argo"],
  },
  {
    name: "DevOps",
    items: ["Jenkins", "GitLab Pipelines", "GitOps", "CI/CD"],
  },
  {
    name: "AI",
    items: ["LiteLLM", "MCP", "Smolagents", "LangChain", "Coder AI Bridge"],
  },
];

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10 font-mono text-neon-indigo-text">
        Skills
      </h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <li
            key={category.name}
            className="brutal-card p-5"
          >
            <h2 className="text-lg font-bold font-mono text-neon-violet mb-3">{category.name}</h2>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="brutal-tag"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
