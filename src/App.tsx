import { Header } from './components/Header'
import { About } from './sections/About'
import { Certifications, Education, Experience } from './sections/Background'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-accent focus:p-3 focus:text-bg">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Anugraha PJ</footer>
    </div>
  )
}
