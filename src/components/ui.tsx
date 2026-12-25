import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline ${className}`}>
      {children}
      <ArrowUpRight size={16} aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line bg-bg px-2.5 py-1 text-sm text-muted">{t}</li>
      ))}
    </ul>
  )
}

export const button = {
  primary: 'inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110',
  secondary: 'inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold transition hover:border-accent',
}
