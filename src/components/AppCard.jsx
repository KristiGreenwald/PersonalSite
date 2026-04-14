import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const STATUS_DOT = {
  live: 'bg-neon shadow-[0_0_8px_rgba(204,255,0,0.8)]',
  beta: 'bg-blue shadow-[0_0_8px_rgba(0,0,255,0.8)]',
  development: 'bg-muted',
}

export default function AppCard({ app, onView, index = 0 }) {
  const dot = STATUS_DOT[app.status] || STATUS_DOT.development

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="card-glass p-5 cursor-pointer group relative"
      onClick={() => onView(app)}
      id={`app-card-${app.id}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onView(app)}
      aria-label={`View ${app.name}`}
    >
      {/* Status dot */}
      <div className="absolute top-4 right-4">
        <div className={`w-2 h-2 rounded-full ${dot}`} title={app.status} />
      </div>

      <div className="flex items-start gap-4">
        <img
          src={app.icon}
          alt={`${app.name} icon`}
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ boxShadow: `0 0 16px ${app.accentColor}40` }}
        />
        <div className="flex-1 min-w-0">
          <p className="font-mono text-xs text-muted mb-1">{app.category}</p>
          <h3 className="font-sans font-bold text-primary text-lg leading-tight">{app.name}</h3>
          <p className="font-body text-sm text-primary/60 mt-1 leading-snug line-clamp-2">{app.tagline}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
          <span className="font-mono text-xs text-muted capitalize">
            {app.status === 'development' ? 'In Development' : app.status}
          </span>
        </div>
        <motion.button
          whileHover={{ x: 3 }}
          className="flex items-center gap-1.5 font-sans font-semibold text-xs uppercase tracking-wider"
          style={{ color: app.accentColor }}
        >
          View <ExternalLink size={11} />
        </motion.button>
      </div>

      {/* Hover glow line */}
      <div
        className="absolute inset-x-0 bottom-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${app.accentColor}80, transparent)` }}
      />
    </motion.div>
  )
}
