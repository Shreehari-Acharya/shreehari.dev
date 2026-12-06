import { ArrowUpRight, ChevronDown } from "lucide-react";
import projects from "../contents/projects.json";

interface Project {
  name: string;
  description: string;
  liveLink: string | null;
  githubLink: string | null;
  stack: string[];
  badge?: string;
  liveLabel?: string;
}

const [featured, more] = [projects.projects.slice(0, 3), projects.projects.slice(3)];

function ProjectCard({
  name,
  description,
  liveLink,
  githubLink,
  stack,
  badge,
  liveLabel = "Live product",
}: Project) {
  const links = [
    { url: liveLink, label: liveLabel },
    { url: githubLink, label: "GitHub" },
  ];

  return (
    <article className="rounded-lg border border-border px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <h3 className="text-sm font-medium text-foreground sm:text-base">{name}</h3>
        {badge && <p className="text-xs text-muted-foreground">{badge}</p>}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {stack.length > 0 && (
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {stack.slice(0, 4).join(" · ")}
        </p>
      )}
      {(liveLink || githubLink) && (
        <ul className="mt-1 flex flex-wrap gap-x-4">
          {links.map(({ url, label }) => url && (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${name}: ${label} (opens in a new tab)`}
                className="inline-flex min-h-8 items-center gap-1 rounded-sm text-xs font-medium text-foreground underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {label}
                <ArrowUpRight className="size-3" aria-hidden={true} />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function ProjectList() {
  return (
    <section className="mt-9 w-full text-left" aria-labelledby="projects-title">
      <h2 id="projects-title" className="text-sm font-medium text-foreground/60">
        FEATURED PROJECTS
      </h2>

      <div className="mt-4 space-y-4">
        {featured.map((project) => <ProjectCard key={project.name} {...project} />)}
      </div>

      <details className="group mt-4">
        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          <ChevronDown className="size-4 group-open:rotate-180" aria-hidden={true} />
          All projects <span className="font-normal text-muted-foreground">({projects.projects.length})</span>
        </summary>
        <div className="mt-2 space-y-4">
          {more.map((project) => <ProjectCard key={project.name} {...project} />)}
        </div>
      </details>
    </section>
  );
}
