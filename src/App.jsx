import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const projectData = [
  {
    title: 'Farm Forecast',
    description: 'Machine Learning based agriculture prediction system for smarter crop planning.',
    category: 'AI / Agriculture',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'Finance Dashboard',
    description: 'React dashboard with charts and transaction management for modern finance teams.',
    category: 'React / Analytics',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'BlogVerse',
    description: 'MERN Stack blogging platform with user stories, editor workflow and SEO-ready content.',
    category: 'MERN Stack',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'Stourist',
    description: 'Travel recommendation web application with curated destination guides and local insights.',
    category: 'Travel / React',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'AI Chatbot',
    description: 'Interactive chatbot application designed to assist users with intelligent conversation flows.',
    category: 'AI / Interface',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'E-Commerce Website',
    description: 'Responsive online shopping platform with product discovery and checkout flows.',
    category: 'Commerce / UI',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  },
  {
    title: 'Sound Pollution Monitoring',
    description: 'IoT based monitoring system for tracking environmental noise and delivering alerts.',
    category: 'IoT / Data',
    github: 'https://github.com/kiran685',
    demo: 'https://github.com/kiran685'
  }
]

function App() {
  return (
    <div className="bg-white text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10">
        <Hero />
        <About />
        <Skills />
        <Projects projects={projectData} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
