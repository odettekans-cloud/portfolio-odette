import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { projects } from '../content'
import { fadeUp } from './motionPresets'

function ProjectCard({ project, index }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(50)
  const y = useMotionValue(40)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(139,155,255,0.22), transparent 55%)`

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width) * 100)
    y.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <motion.article
      {...fadeUp(reduce, 0.05 + index * 0.06)}
      onPointerMove={(e) => {
        if (reduce) return
        handleMove(e)
      }}
      onPointerLeave={() => {
        x.set(50)
        y.set(40)
      }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas-card/90 shadow-card ${
        index % 2 === 1 ? 'lg:translate-y-10' : ''
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <motion.img
          src={project.image}
          alt={`Visuel du projet ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-transparent opacity-90" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-7">
        <div>
          <h3 className="font-display text-xl tracking-tight text-ink">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.description}</p>
        </div>
        <div className="mt-auto flex flex-wrap gap-3">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Démo
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.06] px-4 py-2 text-[13px] font-semibold text-ink-faint">
              Démo
              <span className="text-[11px] font-medium uppercase tracking-[0.16em]">Bientôt</span>
            </span>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-surface px-4 py-2 text-[13px] font-semibold text-accent transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
            >
              GitHub
              <Code2 size={16} strokeWidth={1.5} aria-hidden />
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.06] px-4 py-2 text-[13px] font-semibold text-ink-faint">
              GitHub
              <span className="text-[11px] font-medium uppercase tracking-[0.16em]">À lier</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectsSection() {
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Projets</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Des livrables concrets, du web au mobile
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Chaque carte regroupe le périmètre fonctionnel, les technologies et les accès lorsqu’ils sont publics.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
