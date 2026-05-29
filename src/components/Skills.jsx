import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const CATEGORIES = [
  {
    title: 'Languages',
    accent: 'text-neon-cyan',
    items: ['JavaScript', 'PHP', 'Python', 'C#'],
  },
  {
    title: 'Frameworks',
    accent: 'text-neon-blue',
    items: ['React', 'Node.js', 'Laravel', 'ASP.NET', 'Flask'],
  },
  {
    title: 'Databases',
    accent: 'text-neon-violet',
    items: ['MySQL', 'MongoDB', 'SQL Server'],
  },
  {
    title: 'Tools',
    accent: 'text-neon-cyan',
    items: ['Git', 'REST APIs'],
  },
]

// Flatten for the marquee strip.
const MARQUEE = CATEGORIES.flatMap((c) => c.items)

function Badge({ label }) {
  return (
    <span className="glass shrink-0 rounded-full px-5 py-2.5 font-poppins text-sm text-white/80 transition-all duration-300 hover:scale-110 hover:text-white hover:shadow-glow-cyan">
      {label}
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Capabilities"
          subtitle="The tools and technologies I reach for to ship robust, scalable products."
        />

        {/* Infinite marquee strip */}
        <div className="relative mt-14 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-4">
            {[...MARQUEE, ...MARQUEE].map((label, i) => (
              <Badge key={i} label={label} />
            ))}
          </div>
        </div>

        {/* Categorized glass cards with floating badges */}
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="glass-strong group relative overflow-hidden rounded-3xl p-6"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-opacity duration-500 group-hover:bg-neon-blue/20" />
              <h3
                className={`font-syne text-lg font-bold ${cat.accent}`}
              >
                {cat.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {cat.items.map((item, idx) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.08 }}
                    className="glass cursor-default rounded-xl px-3.5 py-2 font-poppins text-sm text-white/75 transition-colors hover:text-white hover:shadow-glow"
                    style={{ animationDelay: `${idx * 0.2}s` }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
