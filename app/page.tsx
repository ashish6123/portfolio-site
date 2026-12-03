import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { education, openSource, site, skills } from "@/data/site";

export default function Home() {
  return (
    <div className="wrap">
      <h1>Hi, I&apos;m Ashish.</h1>
      {site.intro.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p>
        The quickest way to reach me is <a href={`mailto:${site.email}`}>email</a>. You can also{" "}
        <Link href="/resume">read my resume</Link>, look at my code on{" "}
        <ExternalLink href={site.github}>GitHub</ExternalLink>, or find me on{" "}
        <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>.
      </p>

      <h2 id="work">Projects</h2>
      {projects.map((p) => (
        <div key={p.slug} className="project">
          <h3>
            <Link href={`/projects/${p.slug}`}>{p.title}</Link>
          </h3>
          <span className="kind meta">
            {p.kind}
            {p.status ? `, ${p.status.toLowerCase()}` : ""}
          </span>
          <p>{p.summary}</p>
          {p.context ? <p className="meta">{p.context}</p> : null}
          <div className="linkrow">
            <Link href={`/projects/${p.slug}`}>write-up</Link>
            {p.links.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label.toLowerCase()}
              </ExternalLink>
            ))}
          </div>
        </div>
      ))}

      <h2 id="experience">Experience</h2>
      {experience.map((e) => (
        <div key={e.company} className="row">
          <p className="meta">{e.period}</p>
          <div>
            <h3>
              {e.role}, {e.company}
            </h3>
            <p className="quiet">{e.place}</p>
            <ul className="bullets mt-2">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}

      <h2 id="open-source">Open source</h2>
      <p className="quiet mb-5">Merged and open pull requests. Open ones are still in review.</p>
      {openSource.map((o) => (
        <div key={o.href} className="row">
          <p className="meta">
            {o.repo}
            <br />
            {o.state.toLowerCase()}
          </p>
          <p>
            <ExternalLink href={o.href}>{o.title}</ExternalLink>.{" "}
            <span className="quiet">{o.detail}</span>
          </p>
        </div>
      ))}

      <h2 id="about">Background</h2>
      {education.map((ed) => (
        <div key={ed.degree} className="row">
          <p className="meta">IIT Patna</p>
          <p>
            {ed.degree}. <span className="quiet">{ed.detail}</span>
          </p>
        </div>
      ))}
      <div className="mt-8">
        {skills.map((g) => (
          <div key={g.name} className="row">
            <p className="meta">{g.name.toLowerCase()}</p>
            <p>{g.items.join(", ")}</p>
          </div>
        ))}
      </div>

      <h2 id="contact">Contact</h2>
      <p>
        If you have a role or a project in mind, write to{" "}
        <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere]">
          {site.email}
        </a>
        .
      </p>
    </div>
  );
}
