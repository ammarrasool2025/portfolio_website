import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import { staggerContainer, viewportOnce } from '../lib/motion'

const PROJECTS = [
  {
    title: 'Brain Tumor Detection',
    category: 'AI / Healthcare',
    icon: '🧠',
    gradient: 'from-neon-cyan to-neon-blue',
    description:
      'An AI-powered system using a SegFormer 3D Transformer to segment and detect brain tumors from MRI scans, served through a full MERN dashboard.',
    tech: ['AI Transformer', 'SegFormer 3D', 'PyTorch', 'MERN'],
  },
  {
    title: 'E-Commerce with AI Chatbot',
    category: 'Full-Stack / NLP',
    icon: '🛍️',
    gradient: 'from-neon-violet to-neon-blue',
    description:
      'A modern e-commerce platform featuring an intelligent NLP-driven chatbot for product discovery, support, and conversational shopping.',
    tech: ['MERN', 'Python NLP', 'REST APIs'],
  },
  {
    title: 'Construction Website',
    category: 'Web Platform',
    icon: '🏗️',
    gradient: 'from-neon-blue to-neon-cyan',
    description:
      'A responsive corporate construction platform with project showcases and inquiry management, built on a Laravel + React stack.',
    tech: ['Laravel', 'React', 'MySQL'],
  },
  {
    title: 'Student Management System',
    category: 'Enterprise App',
    icon: '🎓',
    gradient: 'from-neon-violet to-neon-cyan',
    description:
      'A robust student records and administration system with role-based access, reporting, and data integrity built on ASP.NET.',
    tech: ['ASP.NET', 'SQL Server', 'C#'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="A showcase of products where engineering depth meets thoughtful design."
        />

        <motion.div
          variants={staggerContainer(0.16)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="perspective mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
