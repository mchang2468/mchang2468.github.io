import { Link } from 'react-router-dom'
import { FaLinkedin } from 'react-icons/fa'
import { FiFileText } from 'react-icons/fi'
import ymbb2 from './ymbb2.jpeg'
import ecosia from '../experiences/ecosia.avif'
import dfa from '../experiences/dfayale_logo.jpg'
import ymbb1 from '../experiences/ymbb1.jpeg'
import { Tile } from '../../components.jsx'
import { LINKS } from '../../links.js'

const NOW = [
  {
    org: 'Ecosia',
    role: 'Student Project Manager',
    note: 'Leading a Yale student team on user research to grow Ecosia at universities.',
    img: ecosia,
    fit: 'contain',
    bg: '#fff',
  },
  {
    org: 'World Studios Yale',
    role: 'Product Design Consultant and Project Manager',
    note: 'Front-end redesign of the Yale Africa Startup Review website, with Yale School of Management students.',
    img: dfa,
  },
  {
    org: "Yale Men's Basketball",
    role: 'Head Manager',
    note: 'Statistics and data visualization for the coaching staff of a Division I program.',
    img: ymbb1,
  },
]

const Home = () => {
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero__media">
          <img
            className="hero__photo"
            src={ymbb2}
            alt="Michael Chang walking courtside at a Yale basketball game"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__content">
          <h1 id="hero-name" className="hero__name">
            <span>Michael</span>
            <span>Chang</span>
          </h1>
          <p className="hero__lede">
            Statistics and Data Science at Yale, Class of 2029. Head manager for Yale Men&rsquo;s
            Basketball, with work in data analytics, product design, and AI course development.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
              <FiFileText aria-hidden="true" /> Résumé
            </a>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <div className="home-body">
        <section className="now" aria-labelledby="now-title">
          <h2 id="now-title" className="section-title" data-reveal>Currently</h2>
          <ul className="now__list">
            {NOW.map((item) => (
              <li key={item.org} className="now__item" data-reveal>
                <Tile src={item.img} fit={item.fit} bg={item.bg} />
                <div>
                  <h3 className="now__org">{item.org}</h3>
                  <p className="now__role">{item.role}</p>
                  <p className="now__note">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/experiences" className="text-link" data-reveal>
            See all experiences
          </Link>
        </section>

        <section className="contact" aria-labelledby="contact-title" data-reveal>
          <h2 id="contact-title" className="section-title">Get in touch</h2>
          <ul className="contact__list">
            <li>
              <span className="contact__label">Personal</span>
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            </li>
            <li>
              <span className="contact__label">Yale</span>
              <a href={`mailto:${LINKS.yaleEmail}`}>{LINKS.yaleEmail}</a>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}

export default Home
