import { Check, Copy, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { button, ExternalLink, Section } from '../components/ui'
import { profile } from '../data/profile'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <Section id="contact" title="Get in touch">
      <p className="max-w-2xl text-lg leading-relaxed text-muted">
        If you are hiring an AI/ML intern, or want to work on a machine learning or computer vision problem together, I would be glad to hear from you.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}`} className={button.primary}><Mail size={16} aria-hidden /> Email me</a>
        <button type="button" onClick={copy} className={button.secondary}>
          {status === 'copied' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {status === 'copied' ? 'Email copied' : 'Copy email'}
        </button>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {status === 'failed' ? 'Copying is blocked in this browser. The address is ' : ''}<span className="select-all text-ink">{profile.email}</span>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <span className="inline-flex items-center gap-1.5 text-muted"><MapPin size={16} aria-hidden /> {profile.location}</span>
      </div>
      <p className="mt-6 text-sm text-muted">Languages: {profile.languages.join(', ')}</p>
    </Section>
  )
}
