import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' }
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { root: null, rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )

    links.forEach((l) => {
      const el = document.getElementById(l.target)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (e, target) => {
    e.preventDefault()
    const el = document.getElementById(target)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? 'shadow-md border-slate-200/90' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="text-lg font-semibold tracking-tight text-slate-950">
          M.S.S Kiran
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link, idx) => (
            <motion.a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => handleNavClick(e, link.target)}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className={`flex flex-col items-center text-sm font-medium transition-colors ${
                active === link.target ? 'text-brand' : 'text-slate-600 hover:text-slate-950'
              }`}
              aria-current={active === link.target ? 'page' : undefined}
            >
              <span>{link.label}</span>
              {active === link.target ? (
                <span className="mt-1 block h-1 w-6 rounded-full bg-brand" />
              ) : (
                <span className="mt-1 block h-1 w-6 rounded-full bg-transparent" />
              )}
            </motion.a>
          ))}
        </nav>

        <button
          aria-label="Toggle mobile menu"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
        >
          {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-slate-200 bg-white px-6 py-5 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {links.map((link, i) => (
                <motion.a
                  key={link.target}
                  href={`#${link.target}`}
                  onClick={(e) => handleNavClick(e, link.target)}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                    active === link.target ? 'text-brand' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
