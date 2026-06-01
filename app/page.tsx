import Image from "next/image";
import Link from "next/link";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Daniel Isa",
  jobTitle: "Software Engineer",
  description:
    "Full-stack software engineer specialising in cloud infrastructure, AWS, and AI tooling.",
  email: "danielisa1922@gmail.com",
  url: "https://danisa.co.uk",
  sameAs: [
    "https://github.com/Daniel17971",
    "https://www.linkedin.com/in/daniel-i-451a73188",
  ],
  knowsAbout: [
    "AWS",
    "Terraform",
    "Kubernetes",
    "Python",
    "TypeScript",
    "AI tooling",
    "Cloud infrastructure",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-28 fade-in">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
          <Image
            src="/candiate_profile_image.jpeg"
            alt="Daniel Isa"
            width={128}
            height={128}
            className="object-cover brutal-avatar"
            priority
          />
          <div className="flex flex-col gap-4 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight font-mono">
              Daniel Isa
            </h1>
            <p className="text-lg text-foreground/60 leading-relaxed">
              Full-stack software engineer building cloud-native systems and developer tooling.
            </p>
            <div className="flex gap-4 justify-center sm:justify-start">
              <Link
                href="/projects"
                className="brutal-btn-primary px-5 py-2 font-bold font-mono text-sm uppercase tracking-wide"
              >
                View projects
              </Link>
              <Link
                href="/contact"
                className="brutal-btn-secondary px-5 py-2 font-bold font-mono text-sm uppercase tracking-wide"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <p className="text-base leading-7 text-foreground/70 border-l-2 border-neon-violet pl-4">
          I work across the stack with a focus on cloud infrastructure, developer experience,
          and AI tooling. Currently a Software Engineer at the UK Civil Service, where I help
          deploy enterprise-scale developer environments and AI platforms.
        </p>
      </section>
    </>
  );
}
