import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of engineering projects by Daniel Isa — including AWS serverless rearchitecting, cloud development environments, AI orchestration, and enterprise Python SDKs.",
  openGraph: {
    title: "Projects — Daniel Isa",
    description:
      "A selection of engineering projects by Daniel Isa — including AWS serverless rearchitecting, cloud development environments, AI orchestration, and enterprise Python SDKs.",
  },
  alternates: { canonical: "/projects/" },
};

const projects: { title: string; blurb: string; tags: string[] }[] = [
  {
    title: "AWS Serverless Rearchitecting",
    blurb:
      "Rearchitected a serverless AWS backend with TypeScript CDK, adding lambdas and step functions for horizontal scale. Cut costs by over 50% and removed timeout issues.",
    tags: ["AWS", "CDK", "TypeScript", "Lambda", "Step Functions"],
  },
  {
    title: "Cloud Development Environments",
    blurb:
      "Helped deploy enterprise-scale CDEs targeting 1000+ developers — automated AWS deployments via Terraform, eks-flux and GitLab pipelines.",
    tags: ["AWS", "Terraform", "Kubernetes", "GitOps"],
  },
  {
    title: "AI Orchestration in Developer Workspaces",
    blurb:
      "Led a four-engineer trial integrating LiteLLM and MCP servers into developer workspaces. Scoped the work and delivered the demo, earning a performance bonus.",
    tags: ["LiteLLM", "MCP", "AI", "Discovery"],
  },
  {
    title: "Managed Azure LiteLLM Platform",
    blurb:
      "Built Azure infrastructure for a hosted LLM serving 200+ developers. Refactored Terraform into modular form and automated previously manual deployments.",
    tags: ["Azure", "Terraform", "LiteLLM", "CI/CD"],
  },
  {
    title: "Enterprise Python SDK",
    blurb:
      "Maintained and extended an analyst-facing Python SDK processing 100TB/month. Lifted test coverage from 60% to 80% across a 10k-line codebase.",
    tags: ["Python", "Pytest", "SDK"],
  },
];

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10 font-mono text-neon-indigo-text">
        Projects
      </h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <li key={project.title}>
            <article className="h-full brutal-card p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold font-mono text-foreground">{project.title}</h2>
              <p className="text-foreground/60 leading-7 text-sm">{project.blurb}</p>
              <ul className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="brutal-tag"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
