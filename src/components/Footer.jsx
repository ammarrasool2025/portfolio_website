import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const EMAIL = 'ammar.channa2003@outlook.com'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/', Icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: MailIcon },
]

const scrollTo = (e, href) => {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="relative px-6 pb-10 pt-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass flex flex-col items-center gap-6 rounded-3xl px-8 py-8 text-center md:flex-row md:justify-between md:text-left">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="flex items-center gap-2 font-syne text-lg font-bold text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-neon-gradient text-sm text-black">
              AR
            </span>
            Ammar Rasool
          </a>

          {/* Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className="font-poppins text-sm text-white/55 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="glass grid h-10 w-10 place-items-center rounded-xl text-white/60 transition-colors hover:text-neon-cyan"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center font-inter text-xs text-white/40">
          © {new Date().getFullYear()} Ammar Rasool — Full-Stack Web Developer &amp;
          PEC Registered Computer Engineer.
        </p>
      </div>
    </footer>
  )
}
