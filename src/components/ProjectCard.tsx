import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../data/projects'
import { ExternalLink, Tags } from './ui'

function Preview({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)

  if (project.pipeline) {
    return (
      <figure className="flex h-full flex-col justify-center p-6">
        <ol className="space-y-2">
          {project.pipeline.map((step, i) => (
            <li key={step} className="rounded-md border border-line px-3 py-1.5 text-center text-sm" style={{ marginInline: `${(project.pipeline!.length - 1 - i) * 0.4}rem` }}>{step}</li>
          ))}
        </ol>
        <figcaption className="mt-3 text-center text-xs text-muted">Processing pipeline</figcaption>
      </figure>
    )
  }
  if (!project.image || failed) {
    return <div className="flex h-full items-center justify-center text-muted"><ImageOff aria-hidden /><span className="sr-only">Preview unavailable</span></div>
  }
  return (
    <img src={`${import.meta.env.BASE_URL}${project.image.src}`} alt={project.image.alt} loading="lazy" decoding="async"
      onError={() => setFailed(true)} className="h-full w-full object-contain" />
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="aspect-video border-b border-line bg-bg"><Preview project={project} /></div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        <p className="text-sm leading-relaxed"><span className="font-semibold">Problem: </span><span className="text-muted">{project.problem}</span></p>
        <p className="leading-relaxed text-muted">{project.overview}</p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
          {project.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        {project.contribution && <p className="text-sm"><span className="font-semibold">My contribution: </span><span className="text-muted">{project.contribution}</span></p>}
        {project.outcome && <p className="text-sm"><span className="font-semibold">Outcome: </span><span className="text-muted">{project.outcome}</span></p>}
        <div className="mt-auto space-y-4 pt-2">
          <Tags items={project.tech} />
          <div className="flex gap-6 text-sm font-semibold">
            <ExternalLink href={project.repo}>Source code</ExternalLink>
            {project.live && <ExternalLink href={project.live}>Live demo</ExternalLink>}
          </div>
        </div>
      </div>
    </article>
  )
}
