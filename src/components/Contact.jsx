import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const EMAIL = 'ammar.channa2003@outlook.com'

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/', Icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: MailIcon },
]

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28">
      <motion.div
        variants={staggerContainer(0.16)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="glass-strong relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-14"
      >
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-neon-cyan/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-neon-violet/20 blur-3xl" />

        <motion.span
          variants={fadeUp}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-poppins text-xs uppercase tracking-[0.25em] text-neon-cyan"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-glow-cyan" />
          Get In Touch
        </motion.span>

        <motion.h2
          variants={fadeUp}
          className="mx-auto mt-6 max-w-3xl font-syne text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl"
        >
          Let's build something{' '}
          <span className="text-gradient">amazing together.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl font-inter text-white/60 sm:text-lg"
        >
          Have a project in mind or just want to say hello? My inbox is always
          open and I'll get back to you as soon as I can.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-2 rounded-xl bg-neon-gradient px-7 py-3.5 font-poppins font-semibold text-black shadow-glow transition-shadow hover:shadow-glow-cyan"
          >
            <MailIcon className="h-5 w-5" />
            Say Hello
          </MagneticButton>

          <a
            href={`mailto:${EMAIL}`}
            className="font-inter text-sm text-white/60 transition-colors hover:text-white"
          >
            {EMAIL}
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          variants={fadeUp}
          className="mt-12 flex items-center justify-center gap-4"
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              whileHover={{ y: -5, scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="glass grid h-12 w-12 place-items-center rounded-2xl text-white/70 transition-colors hover:text-neon-cyan hover:shadow-glow-cyan"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
