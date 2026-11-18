import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { FaLinkedin } from 'react-icons/fa'
import { FiFileText, FiMail } from 'react-icons/fi'
import Home from './containers/home/index.jsx'
import About from './containers/about/index.jsx'
import Projects from './containers/projects/index.jsx'
import Research from './containers/research/index.jsx'
import Experiences from './containers/experiences/index.jsx'
import SkillsAndPassions from './containers/skillsandpassions/index.jsx'
import Education from './containers/education/index.jsx'
import AwardsAndHonors from './containers/awardsandhonors/index.jsx'
import { LINKS } from './links.js'
import { useScrollEffects } from './scrollEffects.js'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/education', label: 'Education' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/awardsandhonors', label: 'Awards & Honors' },
  { to: '/skillsandpassions', label: 'Skills & Passions' },
]

// Start each page at the top when the route changes.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  useScrollEffects(pathname)
  return null
}

function Header() {
  const { pathname } = useLocation()
  // On narrow screens the nav scrolls sideways; keep the current page's link visible.
  useEffect(() => {
    const nav = document.querySelector('.site-nav')
    const active = nav?.querySelector('.active')
    if (nav && active && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: active.offsetLeft - nav.clientWidth / 2 + active.offsetWidth / 2 })
    }
  }, [pathname])
  return (
    <header className={`site-header${pathname === '/' ? ' site-header--home' : ''}`}>
      <div className="site-header__inner">
        <Link to="/" className="wordmark" aria-label="Michael Chang, home">
          Michael Chang
        </Link>
        <nav className="site-nav" aria-label="Main">
          {NAV.slice(1).map((item) => (
            <NavLink key={item.to} to={item.to} className="site-nav__link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__name">Michael Chang</p>
        <ul className="site-footer__links">
          <li>
            <a href={`mailto:${LINKS.email}`}>
              <FiMail aria-hidden="true" /> {LINKS.email}
            </a>
          </li>
          <li>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">
              <FiFileText aria-hidden="true" /> Résumé
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

function App() {
  return (
    <BrowserRouter basename="/">
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/research" element={<Research />} />
          <Route path="/awardsandhonors" element={<AwardsAndHonors />} />
          <Route path="/skillsandpassions" element={<SkillsAndPassions />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
