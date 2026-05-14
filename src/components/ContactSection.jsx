import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Mail, MapPin, Phone, Send, Share2 } from 'lucide-react'
import { contact } from '../content'
import { fadeUp } from './motionPresets'

export function ContactSection({ formStatus, onFormStatus }) {
  const reduce = useReducedMotion()
  const [fieldError, setFieldError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFieldError(null)
    const form = e.target
    const formData = new FormData(form)
    const email = String(formData.get('email') ?? '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('Adresse email invalide.')
      return
    }
    onFormStatus('loading')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        onFormStatus('success')
        form.reset()
        setTimeout(() => onFormStatus('idle'), 4800)
      } else {
        onFormStatus('error')
      }
    } catch {
      onFormStatus('error')
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <motion.header className="max-w-2xl" {...fadeUp(reduce)}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">Contact</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            Parlons de votre prochain produit
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Stage, mission courte ou collaboration longue : décrivez le contexte, je réponds sous quelques heures ouvrées.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.aside
            {...fadeUp(reduce, 0.06)}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-[1px] shadow-card"
          >
            <div className="rounded-[calc(2rem-1px)] bg-canvas-card/90 p-8">
              <h3 className="font-display text-xl text-ink">Coordonnées</h3>
              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
                    <MapPin size={18} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">Localisation</p>
                    <p className="mt-1 text-ink-soft">{contact.location}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
                    <Mail size={18} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">Email</p>
                    <a className="mt-1 block text-ink-soft transition-colors hover:text-ink" href={`mailto:${contact.email}`}>
                      {contact.email}
                    </a>
                  </div>
                </li>
                {contact.phones.map((phone) => (
                  <li key={phone.href} className="flex gap-3">
                    <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
                      <Phone size={18} strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">{phone.label}</p>
                      <a className="mt-1 block text-ink-soft transition-colors hover:text-ink" href={phone.href}>
                        {phone.value}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={contact.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-[13px] font-semibold text-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98] min-[420px]:flex-none"
                >
                  <Code2 size={18} strokeWidth={1.5} aria-hidden />
                  GitHub
                </a>
                <a
                  href={contact.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-accent/35 bg-accent-surface px-4 py-3 text-[13px] font-semibold text-accent transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98] min-[420px]:flex-none"
                >
                  <Share2 size={18} strokeWidth={1.5} aria-hidden />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-[13px] font-semibold text-canvas shadow-[0_18px_50px_-18px_rgba(124,140,255,0.55)] transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98] min-[420px]:w-auto"
                >
                  <Mail size={18} strokeWidth={1.5} aria-hidden />
                  Email
                </a>
              </div>
            </div>
          </motion.aside>

          <motion.form
            {...fadeUp(reduce, 0.1)}
            action={contact.formAction}
            method="POST"
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas-card/90 p-8 shadow-card"
          >
            <input type="hidden" name="_captcha" value="false" />
            <div className="grid gap-5">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-[13px] font-medium text-ink">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-ink shadow-innerline outline-none transition-[border-color,box-shadow] duration-300 ease-out-expo placeholder:text-ink-faint focus:border-accent/45 focus:ring-2 focus:ring-accent/25"
                  placeholder="Votre nom"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email-field" className="text-[13px] font-medium text-ink">
                  Email
                </label>
                <input
                  id="email-field"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-ink shadow-innerline outline-none transition-[border-color,box-shadow] duration-300 ease-out-expo placeholder:text-ink-faint focus:border-accent/45 focus:ring-2 focus:ring-accent/25"
                  placeholder="vous@exemple.com"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="subject" className="text-[13px] font-medium text-ink">
                  Sujet
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-ink shadow-innerline outline-none transition-[border-color,box-shadow] duration-300 ease-out-expo placeholder:text-ink-faint focus:border-accent/45 focus:ring-2 focus:ring-accent/25"
                  placeholder="Sujet du message"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-[13px] font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-y rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-ink shadow-innerline outline-none transition-[border-color,box-shadow] duration-300 ease-out-expo placeholder:text-ink-faint focus:border-accent/45 focus:ring-2 focus:ring-accent/25"
                  placeholder="Décrivez votre besoin, vos contraintes, vos dates."
                />
              </div>
              {fieldError ? <p className="text-sm text-rose-300">{fieldError}</p> : null}
              <motion.button
                type="submit"
                disabled={formStatus === 'loading'}
                whileTap={reduce || formStatus === 'loading' ? undefined : { scale: 0.985 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-canvas shadow-[0_18px_50px_-18px_rgba(124,140,255,0.55)] transition-transform duration-300 ease-spring disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} strokeWidth={1.5} aria-hidden />
                {formStatus === 'loading' ? 'Envoi en cours' : 'Envoyer'}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
