import { Section } from '../components/ui'
import { activities, certifications, education, experience } from '../data/background'

export function Experience() {
  return (
    <Section id="experience" title="Internships and research">
      <ol className="border-l border-line">
        {experience.map((r) => (
          <li key={r.organisation} className="relative pb-10 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent" />
            <p className="text-sm text-muted">{r.period}</p>
            <h3 className="mt-1 text-lg font-semibold">{r.title}</h3>
            <p className="text-muted">{r.organisation}</p>
            {r.points && <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e) => (
        <div key={e.title} className="flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <h3 className="text-xl font-semibold">{e.title}</h3>
            <p className="mt-1 text-muted">{e.detail}</p>
            <p className="text-muted">{e.organisation}</p>
          </div>
          <div className="md:text-right">
            <p className="text-muted">{e.period}</p>
            <p className="font-display text-2xl font-semibold text-accent">{e.score}</p>
          </div>
        </div>
      ))}
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications and activities">
      <ul className="grid gap-x-10 md:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.name} className="border-t border-line py-4">
            <p className="font-medium">{c.name}</p>
            <p className="text-sm text-muted">{c.issuer}{c.date && `, ${c.date}`}</p>
          </li>
        ))}
        {activities.map((a) => (
          <li key={a.name} className="border-t border-line py-4">
            <p className="font-medium">{a.name}</p>
            <p className="text-sm text-muted">{a.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
