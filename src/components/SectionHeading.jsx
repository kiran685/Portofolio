import { motion } from 'framer-motion'

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      className="mb-10 max-w-2xl"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">Overview</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{subtitle}</p>
    </motion.div>
  )
}

export default SectionHeading
