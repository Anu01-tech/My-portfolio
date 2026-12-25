import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'],
  ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact'],
] as const

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold">{profile.name}</a>
        <button type="button" className="p-2 lg:hidden" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
        <nav id="nav" aria-label="Main" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-16 border-b border-line bg-bg px-5 py-3 lg:static lg:block lg:border-0 lg:p-0`}>
          <ul className="flex flex-col gap-1 lg:flex-row lg:gap-7">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted transition hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
