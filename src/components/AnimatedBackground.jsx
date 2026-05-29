import { motion } from 'framer-motion'

/**
 * AnimatedBackground — fixed, non-distracting cinematic backdrop made of
 * CSS radial gradients, a faint grid, and slow floating neon orbs.
 */
const orbs = [
  {
    color: 'rgba(34,211,238,0.35)',
    size: 480,
    top: '-8%',
    left: '-6%',
    duration: 18,
    delay: 0,
  },
  {
    color: 'rgba(139,92,246,0.32)',
    size: 560,
    top: '35%',
    left: '70%',
    duration: 22,
    delay: 2,
  },
  {
    color: 'rgba(59,130,246,0.3)',
    size: 420,
    top: '72%',
    left: '12%',
    duration: 26,
    delay: 1,
  },
]

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* Base radial wash */}
      <div className="absolute inset-0 bg-radial-glow" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(circle at 50% 30%, black, transparent 75%)',
        }}
      />

      {/* Floating neon orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />
    </div>
  )
}
