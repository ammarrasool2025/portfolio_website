import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../lib/motion'

const STATS = [
  { value: '3.25', label: 'CGPA' },
  { value: 'PEC', label: 'Registered Engineer' },
  { value: '4+', label: 'Featured Projects' },
]

const FACTS = [
  { k: 'Degree', v: 'B.E. Computer Systems Engineering' },
  { k: 'University', v: 'Dawood University of Engineering & Technology' },
  { k: 'PEC Reg. No.', v: 'COMP/028080' },
  { k: 'Focus', v: 'Full-Stack & AI-Driven Web Apps' },
]

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering ideas into reality"
          subtitle="A blend of solid engineering fundamentals and a love for refined, interactive interfaces."
        />

        <motion.div
          variants={staggerContainer(0.18)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {/* Left — narrative */}
          <motion.div
            variants={fadeUp}
            className="glass-strong group relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-neon-violet/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
            <h3 className="font-syne text-2xl font-bold text-white">
              Full-Stack Developer &amp; Computer Engineer
            </h3>
            <p className="mt-5 font-inter leading-relaxed text-white/65">
              I'm Ammar Rasool, a Computer Systems Engineer who graduated from
              Dawood University of Engineering &amp; Technology with a CGPA of
              <span className="font-medium text-white"> 3.25</span>. As a
              <span className="font-medium text-white"> PEC Registered
              Engineer</span> (COMP/028080), I bridge rigorous engineering
              discipline with modern full-stack development.
            </p>
            <p className="mt-4 font-inter leading-relaxed text-white/65">
              I build end-to-end products — from intelligent AI-powered systems
              to polished, production-grade web applications — with a strong
              emphasis on performance, clean architecture, and delightful,
              motion-rich user experiences.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="glass rounded-2xl p-4 text-center"
                >
                  <div className="font-syne text-2xl font-extrabold text-gradient">
                    {s.value}
                  </div>
                  <div className="mt-1 font-poppins text-[11px] uppercase tracking-wider text-white/50">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — quick facts */}
          <motion.div variants={scaleIn} className="flex flex-col gap-6">
            <div className="glass-strong relative flex-1 overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-neon-cyan/20 blur-3xl" />
              <h4 className="font-poppins text-xs uppercase tracking-[0.25em] text-neon-cyan">
                Quick Facts
              </h4>
              <ul className="mt-6 space-y-5">
                {FACTS.map((f) => (
                  <li
                    key={f.k}
                    className="flex flex-col gap-1 border-b border-white/5 pb-4 last:border-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-poppins text-sm text-white/50">
                      {f.k}
                    </span>
                    <span className="font-inter font-medium text-white">
                      {f.v}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
