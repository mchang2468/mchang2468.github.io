import { Page, ExternalLink } from '../../components.jsx'

// Projects grouped by area. Each project can have one or more links.
const GROUPS = [
  {
    title: 'Basketball analytics',
    projects: [
      {
        name: 'Schedule-Adjusted Season Comparison for Yale MBB',
        links: [{ label: 'Open the tracker', href: 'https://claude.ai/artifact/2NXwKREyp3v5j25HP4MjiX' }],
      },
      {
        name: 'Basketball Plus-Minus Stats Possession Tracker',
        links: [{ label: 'Open the tracker', href: 'https://claude.ai/artifact/2NXwKREyp3v5j25HP4MjiX' }],
      },
      {
        name: 'Basketball Paint Touches Possession Tracker',
        links: [{ label: 'Open the tracker', href: 'https://claude.ai/public/artifacts/1f22c6a7-5191-4b59-8128-3a65ab681bd9' }],
      },
      {
        name: 'Basketball Ball Reversal Possession Tracker',
        links: [{ label: 'Open the tracker', href: 'https://claude.ai/public/artifacts/6877a0fd-fb9f-4005-922a-33b2206372dc' }],
      },
      {
        name: 'Yale Men’s Basketball Cumulative Reversal Data Sheet Template',
        links: [{ label: 'Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1ULqkaAw3pYtHSvavfLuvv-h-PNb1hHTnpl0Lz80tZhk/edit?usp=sharing' }],
      },
      {
        name: 'Rutgers Prep Boys’ Basketball Cumulative Statistics',
        links: [{ label: 'Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1Qjt7YO_-U5pQ9KyPyZQCD1rEjXZyUAGj3OBecTe4-t8/edit?usp=sharing' }],
      },
    ],
  },
  {
    title: 'Web and product design',
    projects: [
      {
        name: 'Yale Africa Startup Review Website Redesign',
        links: [
          { label: 'Live site', href: 'https://yasr.org/' },
          { label: 'Case study on Behance', href: 'https://www.behance.net/gallery/247106937/YASR?tracking_source=search_projects|yasr&l=0' },
          { label: 'Prototype on Wix', href: 'https://samuelkitara14.wixsite.com/website-2' },
        ],
      },
      {
        name: 'SOCY 1200: Introduction to Using AI to Study Society',
        detail: 'Course website',
        links: [{ label: 'Visit the site', href: 'https://mchang2468.github.io/socy1200-new/' }],
      },
      {
        name: 'Uneccersarily Difficult Game',
        detail: 'light game',
        links: [{ label: 'Play the game', href: 'https://claude.ai/artifact/QNS12Nfx9kfZgf71ToX8ER' }],
      },
    ],
  },
  {
    title: 'Writing and publishing',
    projects: [
      {
        name: 'Yale Daily News',
        detail: 'Print issues',
        links: [{ label: 'Issuu', href: 'https://issuu.com/yaledailynews' }],
      },
      {
        name: 'The Argo',
        detail: 'High school newspapers',
        links: [{ label: 'Google Drive', href: 'https://drive.google.com/drive/folders/1t1kejBp4pUpkWmhu1t66p9H43ZozxHQR?usp=sharing' }],
      },
    ],
  },
  {
    title: 'Code',
    projects: [
      {
        name: 'Tic-Tac-Toe in Python',
        links: [{ label: 'GitHub', href: 'https://github.com/mchang2468/tic-tac-toe' }],
      },
      {
        name: 'This Portfolio Website',
        links: [{ label: 'GitHub', href: 'https://github.com/mchang2468/mchang2468.github.io' }],
      }
    ],
  },
]

export function LinkList({ projects }) {
  return (
    <ul className="link-list">
      {projects.map((p) => (
        <li key={p.name} className="link-list__item" data-reveal>
          <div className="link-list__text">
            <h3 className="link-list__name">{p.name}</h3>
            {p.detail && <p className="link-list__detail">{p.detail}</p>}
          </div>
          <div className="link-list__links">
            {p.links.map((l) => (
              <ExternalLink key={l.href} href={l.href} className="pill-link">
                {l.label}
              </ExternalLink>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}

const Projects = () => {
  return (
    <Page title="Projects">
      {GROUPS.map((g) => (
        <section key={g.title} className="group">
          <h2 className="section-title" data-reveal>{g.title}</h2>
          <LinkList projects={g.projects} />
        </section>
      ))}
    </Page>
  )
}

export default Projects
