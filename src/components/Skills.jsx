import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs']
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'MySQL']
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code']
  },
  {
    title: 'Machine Learning',
    skills: ['Linear Regression', 'Data Preprocessing', 'Model Integration']
  }
]

function Skills() {
  return (
    <section id="skills" className="pt-20">
      <SectionHeading
        title="Skills"
        subtitle="A curated view of technical expertise across frontend, backend, databases, tooling, and Machine Learning." 
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-slate-950">{group.title}</h3>
            <div className="mt-5 space-y-3">
              {group.skills.map((item) => (
                <div key={item} className="rounded-3xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default Skills
