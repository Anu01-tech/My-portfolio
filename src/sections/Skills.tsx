import { Section, Tags } from '../components/ui'
import { skills } from '../data/skills'

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-3 py-5 md:grid-cols-[16rem_1fr] md:items-center">
            <dt className="font-medium">{s.group}</dt>
            <dd><Tags items={s.items} /></dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
