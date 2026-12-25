import { ArrowDown, Download } from 'lucide-react'
import { button, ExternalLink } from '../components/ui'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.6fr_1fr] lg:items-end">
      <div>
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">{profile.name}</h1>
        <p className="mt-5 max-w-2xl text-lg font-medium text-accent">{profile.headline}</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className={button.primary}>View Projects <ArrowDown size={16} aria-hidden /></a>
          {__RESUME_FILE__ && (
            <a href={`${import.meta.env.BASE_URL}${__RESUME_FILE__}`} download className={button.secondary}>
              <Download size={16} aria-hidden /> Download Resume
            </a>
          )}
        </div>
        <div className="mt-6 flex gap-6 text-sm font-medium">
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {profile.facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-6 py-4">
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="text-right font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
