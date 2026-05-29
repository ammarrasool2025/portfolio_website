import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { staggerContainer } from '../lib/motion'

const word = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: 'spring', stiffness: 110, damping: 16 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

const HEADLINE = ["Hi,", "I'm", 'Ammar', 'Rasool']

const scrollTo = (e, href) => {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28"
    >
      <motion.div
        variants={staggerContainer(0.12, 0.3)}
        initial="hidden"
        animate="show"
        className="perspective relative z-10 flex max-w-4xl flex-col items-center text-center"
      >
        {/* Availability badge */}
        <motion.span
          variants={item}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 font-poppins text-xs uppercase tracking-[0.25em] text-white/70"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for work
        </motion.span>

        {/* Staggered headline */}
        <h1 className="preserve-3d font-syne text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl md:text-8xl">
          {HEADLINE.map((w, i) => (
            <motion.span
              key={i}
              variants={word}
              className={`mr-4 inline-block ${i >= 2 ? 'text-gradient' : ''}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl font-inter text-lg text-white/65 sm:text-xl"
        >
          Full-Stack Web Developer &amp;{' '}
          <span className="font-medium text-white">
            PEC Registered Computer Engineer
          </span>{' '}
          crafting fast, intelligent, and beautifully animated web experiences.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            href="#projects"
            onClick={(e) => scrollTo(e, '#projects')}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-neon-gradient px-7 py-3.5 font-poppins font-semibold text-black shadow-glow transition-shadow hover:shadow-glow-cyan"
          >
            <span className="relative z-10">View My Work</span>
            <span className="relative z-10 transition-transform group-hover:translate-x-1">
              →
            </span>
          </MagneticButton>

          <MagneticButton
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="glow-border inline-flex items-center gap-2 rounded-xl bg-white/5 px-7 py-3.5 font-poppins font-medium text-white transition-shadow hover:shadow-glow-violet"
          >
            Contact Me
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        onClick={(e) => scrollTo(e, '#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
      >
        <span className="font-poppins text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-neon-cyan"
          />
        </span>
      </motion.a>
    </section>
  )
}
