import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Daniel Isa — software engineer based in the UK.",
  openGraph: {
    title: "Contact — Daniel Isa",
    description: "Get in touch with Daniel Isa — software engineer based in the UK.",
  },
  alternates: { canonical: "/contact/" },
};

const contactEmail = "danielisa1922@gmail.com";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6 font-mono text-neon-indigo-text">
        Contact
      </h1>
      <p className="text-foreground/60 leading-7 mb-8 border-l-2 border-neon-violet pl-4">
        The fastest way to reach me is by email:{" "}
        <a
          href={`mailto:${contactEmail}`}
          className="font-mono font-bold text-neon-blue underline underline-offset-4 decoration-neon-blue"
        >
          {contactEmail}
        </a>
        .
      </p>

      <form className="flex flex-col gap-4 opacity-60 pointer-events-none">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wide text-neon-indigo-text">Name</span>
          <input
            type="text"
            disabled
            className="border-2 border-neon-indigo/70 bg-transparent px-3 py-2 font-mono text-sm text-foreground/60"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wide text-neon-indigo-text">Email</span>
          <input
            type="email"
            disabled
            className="border-2 border-neon-indigo/70 bg-transparent px-3 py-2 font-mono text-sm text-foreground/60"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-mono font-bold uppercase tracking-wide text-neon-indigo-text">Message</span>
          <textarea
            rows={5}
            disabled
            className="border-2 border-neon-indigo/70 bg-transparent px-3 py-2 font-mono text-sm text-foreground/60"
          />
        </label>
        <button
          type="submit"
          disabled
          className="self-start brutal-btn-primary px-5 py-2 font-bold font-mono text-sm uppercase tracking-wide opacity-50 cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </section>
  );
}
