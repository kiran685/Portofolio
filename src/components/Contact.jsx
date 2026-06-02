import { FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'

function Contact() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus(null)
    setLoading(true)

    const form = e.target
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (res.ok) {
        setStatus({ type: 'success', message: 'Message sent — I will reply soon.' })
        form.reset()
      } else {
        const json = await res.json()
        setStatus({ type: 'error', message: json?.error || 'Failed to send message.' })
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error. Please try again later.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="pt-20">
      <SectionHeading
        title="Contact"
        subtitle="Get in touch for collaboration, freelance opportunities, or questions about development and Machine Learning projects."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]"
      >
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700">
              Name
              <input
                name="name"
                type="text"
                placeholder="Your name"
                required
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input
                name="email"
                type="email"
                placeholder="your@email.com"
                required
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Message
              <textarea
                name="message"
                rows="5"
                placeholder="Tell me about your project"
                required
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {status && (
              <p className={`mt-2 text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {status.message}
              </p>
            )}
          </form>
        </div>

        <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <FiMail className="h-6 w-6 text-brand" />
              <div>
                <p className="text-sm font-semibold text-slate-950">Email</p>
                <p className="text-sm text-slate-600">sskiran961@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <FiPhone className="h-6 w-6 text-brand" />
              <div>
                <p className="text-sm font-semibold text-slate-950">Phone</p>
                <p className="text-sm text-slate-600">+91 8555828999</p>
              </div>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <FiGithub className="h-6 w-6 text-brand" />
              <div>
                <p className="text-sm font-semibold text-slate-950">GitHub</p>
                <a
                  href="https://github.com/kiran685"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-600 transition hover:text-brand"
                >
                  github.com/kiran685
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <FiLinkedin className="h-6 w-6 text-brand" />
              <div>
                <p className="text-sm font-semibold text-slate-950">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/ss-kiran-8a8a812a0"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-600 transition hover:text-brand"
                >
                  linkedin.com/in/ss-kiran-8a8a812a0
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
