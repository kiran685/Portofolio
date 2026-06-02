import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const aboutCards = [
  {
    title: 'Web Development Intern',
    subtitle: 'Microlan IT Services',
    timeframe: 'May 2025 – June 2025'
  },
  {
    title: 'B.Tech Computer Science Engineering',
    subtitle: 'JNTUGV College of Engineering',
    timeframe: '2023 – 2027'
  }
]

function About() {
  return (
    <section id="about" className="pt-20">
      <SectionHeading
        title="About Me"
        subtitle="Full Stack Developer with experience in building scalable web applications and integrating Machine Learning solutions. Skilled in React.js, Node.js, MongoDB and modern web technologies."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-6 lg:grid-cols-[1.8fr_1fr] lg:items-start"
      >
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft">
          <p className="text-base leading-8 text-slate-600">
            I am a dedicated developer who enjoys turning product ideas into polished user experiences. I focus on responsive design, reusable component architecture, and integrating intelligent data workflows to elevate every project.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {aboutCards.map((card) => (
              <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-950">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{card.subtitle}</p>
                <p className="mt-4 text-sm font-medium text-brand">{card.timeframe}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <h3 className="text-xl font-semibold text-slate-950">Professional Summary</h3>
          <p className="mt-4 text-base leading-8 text-slate-600">
            I build reliable digital products using modern stacks, focusing on frontend interactivity, backend APIs, and data-driven services. My experience spans building full-stack applications and enhancing them with Machine Learning capabilities.
          </p>
          <div className="mt-8 space-y-4">
            <div className="rounded-3xl bg-brandSoft p-4">
              <p className="text-sm font-semibold text-brand">React.js • Tailwind CSS • Modern UI</p>
            </div>
            <div className="rounded-3xl bg-brandSoft p-4">
              <p className="text-sm font-semibold text-brand">Node.js • Express.js • REST APIs</p>
            </div>
            <div className="rounded-3xl bg-brandSoft p-4">
              <p className="text-sm font-semibold text-brand">Machine Learning • Model Integration • Data Pipelines</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
