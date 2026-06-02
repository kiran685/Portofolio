import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import SectionHeading from './SectionHeading.jsx'

function Projects({ projects }) {
  return (
    <section id="projects" className="pt-20">
      <SectionHeading
        title="Projects"
        subtitle="Modern project showcases with clean visuals, useful descriptions, and action links to GitHub and live experiences."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-6 lg:grid-cols-2"
      >
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
            whileHover={{ scale: 1.02 }}
            className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft"
          >
            <div className="relative overflow-hidden bg-slate-100 p-6">
              <div className="aspect-[16/9] rounded-[1.75rem] bg-gradient-to-br from-brand/15 to-slate-100" />
              <div className="absolute inset-x-6 bottom-6 rounded-3xl bg-white/95 p-5 shadow-lg shadow-slate-200/70 backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">{project.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">{project.title}</h3>
              </div>
            </div>
            <div className="space-y-5 p-6">
              <p className="text-slate-600">{project.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand hover:bg-brandSoft"
                >
                  <FiGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export default Projects
