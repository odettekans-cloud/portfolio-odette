import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { PageLoader } from './components/PageLoader.jsx'
import { HeaderNav } from './components/HeaderNav.jsx'
import { HeroSection } from './components/HeroSection.jsx'
import { AboutSection } from './components/AboutSection.jsx'
import { SkillsSection } from './components/SkillsSection.jsx'
import { ProjectsSection } from './components/ProjectsSection.jsx'
import { FormationSection } from './components/FormationSection.jsx'
import { QualitiesSection } from './components/QualitiesSection.jsx'
import { LanguagesInterestsSection } from './components/LanguagesInterestsSection.jsx'
import { ContactSection } from './components/ContactSection.jsx'
import { Footer } from './components/Footer.jsx'
import { Popup } from './components/Popup.jsx'

export default function App() {
  const reduce = useReducedMotion()
  const [booting, setBooting] = useState(true)
  const [formStatus, setFormStatus] = useState('idle')

  const { scrollYProgress } = useScroll()
  const progressSpring = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.35 })
  const barScaleX = useTransform(progressSpring, [0, 1], [0, 1])

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), reduce ? 120 : 720)
    return () => window.clearTimeout(t)
  }, [reduce])

  return (
    <div className="relative min-h-[100dvh] bg-canvas text-ink">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-canvas opacity-0 transition focus:translate-y-0 focus:opacity-100"
      >
        Aller au contenu
      </a>

      <PageLoader visible={booting} />

      <div className="noise-overlay" aria-hidden />

      <motion.div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[35] h-[2px] origin-left bg-gradient-to-r from-accent/40 via-accent to-sky-300/70"
        style={{ scaleX: barScaleX }}
        aria-hidden
      />

      <Popup status={formStatus} onClose={() => setFormStatus('idle')} />

      <HeaderNav />

      <main id="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <FormationSection />
        <QualitiesSection />
        <LanguagesInterestsSection />
        <ContactSection formStatus={formStatus} onFormStatus={setFormStatus} />
      </main>

      <Footer />
    </div>
  )
}
