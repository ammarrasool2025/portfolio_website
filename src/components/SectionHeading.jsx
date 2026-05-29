import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

/**
 * SectionHeading — consistent eyebrow + oversized title + optional subtitle,
 * revealed with a staggered scroll animation.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <motion.div
      variants={staggerContainer(0.15)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex flex-col ${alignment} gap-4`}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-poppins text-xs uppercase tracking-[0.25em] text-neon-cyan"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-glow-cyan" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={fadeUp}
        className="font-syne text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="max-w-2xl font-inter text-base leading-relaxed text-white/60 sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
