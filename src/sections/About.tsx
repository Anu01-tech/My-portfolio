import { Section } from '../components/ui'
import { profile } from '../data/profile'

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        {profile.about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  )
}
