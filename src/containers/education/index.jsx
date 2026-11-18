import yale from './yale.webp'
import rutgers from './rutgers.jpg'
import cornell from './cornell.png'
import { Page, Tile } from '../../components.jsx'

const SCHOOLS = [
  {
    name: 'Yale University',
    img: yale,
    degree: 'Bachelor of Science in Statistics and Data Science',
    dates: 'August 2025 – present',
    result: 'Expected graduation May 2029',
    gpa: 'GPA 3.8 / 4.0',
    details: [
      {
        label: 'Coursework',
        items: [
          'Linear Algebra',
          'Data Exploration and Analysis',
          'Econometrics',
          'Information Systems',
          'Data Structures and Programming Techniques',
          'Probability Theory',
          'Computers, Networks, and Society',
        ],
      },
      {
        label: 'Activities',
        items: ['Yale MBB', 'YDN', 'YMESBA', 'DFA', 'y/cs', 'Clash at Yale'],
      },
    ],
  },
  {
    name: 'Rutgers Preparatory School',
    img: rutgers,
    degree: 'High School Diploma',
    dates: 'September 2021 – June 2025',
    result: 'Graduated June 2025',
    gpa: 'GPA 4.67 weighted, SAT 1570 / 1600',
    details: [
      {
        label: 'Honors',
        items: ['Cum Laude', 'August H. Daviet Scholarship', 'Highest Academic Honors'],
      },
      {
        label: 'Coursework',
        items: [
          'Multivariable and Vector Calculus',
          'Cybersecurity',
          'Data Analysis with Python',
          'AP Computer Science A',
          'AP Calculus BC',
          'Game Theory',
        ],
      },
      {
        label: 'Activities',
        items: [
          'Tri-M Music Honor Society',
          'National English Honor Society',
          'Société Honoraire de Français',
          'The Argo (school newspaper)',
          'Speech and Debate Club',
          'Orchestras',
          'Basketball',
          'Tennis',
          'Senior Prefect',
        ],
      },
    ],
  },
  {
    name: 'Cornell University',
    img: cornell,
    fit: 'contain',
    bg: '#b31b1b',
    degree: 'COGST 1101 / CS 1710: Introduction to Cognitive Science',
    dates: 'June 2023 – July 2023',
    gpa: 'GPA 4.000',
    details: [],
  },
]

const Education = () => {
  return (
    <Page title="Education">
      <ol className="entries">
        {SCHOOLS.map((s) => (
          <li key={s.name} className="entry" data-reveal>
            <Tile src={s.img} fit={s.fit} bg={s.bg} alt={`${s.name} logo`} />
            <div className="entry__body">
              <h2 className="entry__org">{s.name}</h2>
              <p className="entry__role">{s.degree}</p>
              <p className="entry__meta">
                <span>{s.dates}</span>
                {s.result && <span>{s.result}</span>}
                <span>{s.gpa}</span>
              </p>
              {s.details.length > 0 && (
                <dl className="details">
                  {s.details.map((d) => (
                    <div key={d.label} className="details__row">
                      <dt>{d.label}</dt>
                      <dd>
                        <ul className="chips">
                          {d.items.map((i) => (
                            <li key={i} className="chip">{i}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Page>
  )
}

export default Education
