import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/ExternalLink";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title}: ${project.kind}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.summary, url: `/projects/${project.slug}` },
    twitter: { title, description: project.summary },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap">
      <p className="meta mt-10">
        <Link href="/#work">← all projects</Link>
      </p>
      <h1 className="mt-4!">{project.title}</h1>
      <p className="meta">
        {project.kind}
        {project.context ? `. ${project.context}` : ""}
        {project.status ? `. ${project.status}` : ""}
      </p>
      <p className="mt-5">{project.summary}</p>
      <div className="linkrow mt-4">
        {project.links.length === 0 ? (
          <span className="quiet">private repository, no public links</span>
        ) : (
          project.links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label.toLowerCase()}
            </ExternalLink>
          ))
        )}
      </div>

      <h2>The problem</h2>
      {project.problem.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h2>What I built</h2>
      <ul className="bullets">
        {project.built.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <h2>How it fits together</h2>
      <ol className="steps">
        {project.architecture.map((step) => (
          <li key={step.name}>
            <strong className="font-semibold">{step.name}.</strong>{" "}
            <span className="quiet">{step.detail}</span>
          </li>
        ))}
      </ol>

      <h2>Where it stands</h2>
      {project.outcome.map((o) => (
        <p key={o}>{o}</p>
      ))}
      <p className="meta mt-6">Built with {project.stack.join(", ")}.</p>

      <p className="mt-12">
        Next: <Link href={`/projects/${next.slug}`}>{next.title}</Link>{" "}
        <span className="quiet">({next.kind.toLowerCase()})</span>
      </p>
    </article>
  );
}
