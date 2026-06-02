import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import profile from '../assets/profile.svg'

function Hero() {
  return (
    <section id="home" className="grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft sm:p-10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-slate-100" />
        <div className="relative flex h-full flex-col items-center justify-center gap-8 text-center sm:gap-10 lg:text-left">
          <img
            src={profile}
            alt="Profile of M.S.S Kiran"
            className="h-72 w-72 rounded-full border-8 border-white object-cover shadow-2xl sm:h-80 sm:w-80"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        className="space-y-8"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Hello, I'm</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            M.S.S Kiran
          </h1>
          <p className="mt-3 text-xl font-semibold text-slate-700">Full Stack Developer</p>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Passionate Full Stack Developer with experience in React.js, Node.js, MongoDB and Machine Learning. I enjoy building scalable web applications and solving real-world problems through technology.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="/resume.txt"
            download
            className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white shadow-lg shadow-slate-200/80 transition hover:bg-slate-800"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
          >
            Contact Me
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:max-w-md">
          <a
            href="https://github.com/kiran685"
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand hover:bg-brandSoft"
          >
            <FiGithub className="mx-auto text-2xl text-slate-900 group-hover:text-brand" />
            <p className="mt-3 text-sm font-semibold text-slate-700">GitHub</p>
          </a>
          <a
            href="https://www.linkedin.com/in/ss-kiran-8a8a812a0"
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand hover:bg-brandSoft"
          >
            <FiLinkedin className="mx-auto text-2xl text-slate-900 group-hover:text-brand" />
            <p className="mt-3 text-sm font-semibold text-slate-700">LinkedIn</p>
          </a>
          <a
            href="mailto:sskiran961@gmail.com"
            className="group rounded-3xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand hover:bg-brandSoft"
          >
            <FiMail className="mx-auto text-2xl text-slate-900 group-hover:text-brand" />
            <p className="mt-3 text-sm font-semibold text-slate-700">Email</p>
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
