import { ExternalLink, Github } from "lucide-react";
import { Section } from "@/app/components/ui/section";
import { Badge } from "@/app/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { ProjectGallery } from "@/app/components/project-gallery";
import { Reveal, Stagger } from "@/app/components/reveal";
import { PROJECTS, type Project } from "@/lib/data";

function ProjectLinks({ project }: { project: Project }) {
  const hasRepos = Boolean(project.repos?.length || project.repoUrl);
  if (!project.liveUrl && !hasRepos) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live Demo
        </a>
      )}
      {project.repos?.map((repo) => (
        <a
          key={repo.url}
          href={repo.url}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
        >
          <Github className="h-3.5 w-3.5" />
          {repo.label}
        </a>
      ))}
      {!project.repos?.length && project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80 transition-colors hover:text-foreground"
        >
          <Github className="h-3.5 w-3.5" />
          Code
        </a>
      )}
    </div>
  );
}

export function Projects() {
  const showcaseProjects = PROJECTS.filter(
    (p) => p.screenshots && p.screenshots.length > 0
  );
  const standardProjects = PROJECTS.filter(
    (p) => !p.screenshots || p.screenshots.length === 0
  );

  return (
    <Section
      id="projects"
      title="Selected Projects"
      subtitle="A few things I've built or led across product and contract work."
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {showcaseProjects.map((p, idx) => (
          <Reveal key={p.title} variant="up" delay={idx * 100}>
            <Card className="group overflow-hidden">
              <div className="grid gap-6 p-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-8">
                <ProjectGallery
                  screenshots={p.screenshots!}
                  projectTitle={p.title}
                />

                <div className="flex h-full flex-col gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle className="text-xl leading-tight sm:text-2xl">
                        {p.title}
                      </CardTitle>
                      {p.featured && (
                        <Badge variant="default" className="shrink-0">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="outline">
                        {s}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto pt-1">
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}

        {standardProjects.length > 0 && (
          <Stagger
            as="div"
            className="grid gap-6 md:grid-cols-2"
            step={120}
            initialDelay={80}
            variant="up"
            itemClassName="h-full"
          >
            {standardProjects.map((p) => (
              <Card key={p.title} className="group flex h-full flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="leading-tight">{p.title}</CardTitle>
                    {p.featured && (
                      <Badge variant="default" className="shrink-0">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {p.description}
                  </p>
                </CardHeader>

                <CardContent className="mt-auto space-y-4">
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="outline">
                        {s}
                      </Badge>
                    ))}
                  </div>

                  <ProjectLinks project={p} />
                </CardContent>
              </Card>
            ))}
          </Stagger>
        )}
      </div>
    </Section>
  );
}
