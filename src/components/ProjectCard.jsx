import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { fadeUp } from '../lib/motion'

/**
 * ProjectCard — glassmorphic card with a smooth 3D tilt that tracks the
 * cursor, plus a moving glow highlight.
 */
export default function ProjectCard({ project }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rx = useSpring(useTransform(my, [0, 1], [9, -9]), {
    stiffness: 150,
    damping: 15,
  })
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), {
    stiffness: 150,
    damping: 15,
  })

  const glowX = useTransform(mx, (v) => `${v * 100}%`)
  const glowY = useTransform(my, (v) => `${v * 100}%`)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(99,102,241,0.18), transparent 70%)`

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }
  const reset = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group preserve-3d glass-strong relative overflow-hidden rounded-3xl p-7"
    >
      {/* Cursor glow */}
      <motion.div
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Header row */}
      <div
        style={{ transform: 'translateZ(40px)' }}
        className="relative flex items-start justify-between"
      >
        <span
          className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${project.gradient} font-syne text-lg font-bold text-black shadow-glow`}
        >
          {project.icon}
        </span>
        <span className="glass rounded-full px-3 py-1 font-poppins text-[11px] uppercase tracking-wider text-white/60">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div style={{ transform: 'translateZ(28px)' }} className="relative mt-6">
        <h3 className="font-syne text-xl font-bold text-white transition-colors group-hover:text-gradient">
          {project.title}
        </h3>
        <p className="mt-3 font-inter text-sm leading-relaxed text-white/60">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="glass rounded-lg px-2.5 py-1 font-poppins text-[12px] text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div
        style={{ transform: 'translateZ(28px)' }}
        className="relative mt-7 flex items-center gap-2 font-poppins text-sm font-medium text-neon-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        Explore project
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </div>
    </motion.article>
  )
}
