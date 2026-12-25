import { ProjectCard } from '../components/ProjectCard'
import { Section, Tags } from '../components/ui'
import { ongoing, projects } from '../data/projects'

export function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>

      <h3 className="mt-16 font-display text-2xl font-semibold">Currently working on</h3>
      <article className="mt-6 rounded-xl border border-dashed border-accent/60 bg-surface p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="font-display text-xl font-semibold">{ongoing.name}</h4>
          <span className="rounded-full border border-accent px-3 py-0.5 text-xs font-semibold text-accent">{ongoing.status}</span>
        </div>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{ongoing.objective}</p>
        <dl className="mt-6 grid gap-6 text-sm md:grid-cols-3">
          <div><dt className="font-semibold">Current activities</dt><dd className="mt-2"><ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-accent">{ongoing.current.map((c) => <li key={c}>{c}</li>)}</ul></dd></div>
          <div><dt className="font-semibold">Models explored</dt><dd className="mt-2 text-muted">{ongoing.models.join(', ')}</dd></div>
          <div><dt className="font-semibold">Dataset</dt><dd className="mt-2 text-muted">{ongoing.dataset}</dd></div>
        </dl>
        <div className="mt-6"><Tags items={ongoing.tech} /></div>
      </article>
    </Section>
  )
}
