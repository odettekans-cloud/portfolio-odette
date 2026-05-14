import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export function Popup({ status, onClose }) {
  if (status === 'idle' || status === 'loading') return null

  const success = status === 'success'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-4"
      role="presentation"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[1.75rem] border border-white/[0.1] bg-canvas-card p-8 shadow-lift"
      >
        <div
          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${
            success ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/30 bg-rose-400/10 text-rose-200'
          }`}
        >
          {success ? <CheckCircle2 size={22} strokeWidth={1.5} /> : <AlertCircle size={22} strokeWidth={1.5} />}
        </div>
        <h3 id="popup-title" className="font-display text-xl text-ink">
          {success ? 'Message envoyé' : 'Envoi impossible'}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          {success
            ? 'Merci pour votre message. Je vous répondrai dès que possible.'
            : 'Une erreur est survenue. Réessayez ou écrivez-moi directement par email.'}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-4 py-3 text-sm font-semibold text-canvas transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
        >
          {success ? 'Fermer' : 'Compris'}
        </button>
      </motion.div>
    </div>
  )
}
