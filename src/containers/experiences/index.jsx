import ycs from './ycs.jpg'
import ydn from './ydn.jpg'
import yudi from './yudi.png'
import ymesba from './ymesba.jpg'
import dfa from './dfayale_logo.jpg'
import clash from './clash.jpeg'
import mega from './mega.png'
import argo from './argo.png'
import nsda from './nsda.png'
import orch from './orch.jpg'
import chinese from './chinese.png'
import py from './py.gif'
import resilience from './resilience.png'
import ten from './ten.jpg'
import bball from './bball.jpg'
import ymbb1 from './ymbb1.jpeg'
import yale1 from './yale1.webp'
import bnbmc from './bnbmc.png'
import lenovo from './lenovo.jpg'
import ecosia from './ecosia.avif'
import { Page, Tile } from '../../components.jsx'

// To add an experience, add an object to this list (newest first).
// fit: 'contain' keeps wide logos whole; bg sets the tile color behind them.
const EXPERIENCES = [
  {
    org: 'Ecosia',
    role: 'Student Project Manager',
    img: ecosia, fit: 'contain', bg: '#fff',
    points: [
      'Managed team of 10 undergraduates; collaborated with a commercial growth manager at Ecosia to design solutions to grow the user base',
      'Administered 60+ user interviews with university students, identified prevalent user groups, and devised solutions targeting friction points',
    ],
  },
  {
    org: 'Yale University',
    role: 'AI + Sociology Research Assistant',
    img: yale1,
    points: [
      'Planned curriculum and teaching objectives with Professor Daniel Karell',
      'Synthesized 50+ AI-related research papers to develop 500+ slides, the course website, and supplemental course materials for SOCY 1200',
    ],
  },
  {
    org: 'Bergen New Bridge Medical Center',
    role: 'Data Analytics Intern',
    img: bnbmc, fit: 'contain', bg: '#fff',
    points: [
      'Conducted ETL processes on data to further strategic business objectives',
      'Programmed 10+ data dashboards for use by executives and directors',
      'Performed sentiment analysis on 1,000+ patient reviews',
    ],
  },
  {
    org: 'Lenovo',
    role: 'Student Product Designer',
    img: lenovo,
    points: [
      'Collaborated with undergraduates and Lenovo employees to design a full solution stack to boost public perception of Lenovo’s TrackPoint',
      'Presented research findings to executives at Lenovo’s U.S. headquarters',
      'Piloted and schematized user studies on 90+ Yale community members',
    ],
  },
  {
    org: 'World Studios Yale',
    role: 'Product Design Consultant and Project Manager',
    img: dfa,
    points: [
      'Applied front-end development skills to redesign the Yale Africa Startup Review’s website, focusing on optimized user experience',
      'Collaborated with Yale School of Management students to enhance marketing strategy and outreach to stakeholders with $1B+ valuation',
    ],
  },
  {
    org: 'Yale Men’s Basketball',
    role: 'Student Manager, Head Manager',
    img: ymbb1,
    points: [
      'Analyzed player statistics and created data visualizations for reference by NCAA Division I coaches, contributing to a 24–7 championship season',
      'Researched statistical records to prepare coaching reports regarding the efficacy of pick-and-roll defense, ball reversal, and substitution strategies',
    ],
  },
  {
    org: 'MEGA',
    role: 'Hackathon Winner, Debate Lead, Chief Marketing Officer, President, Senior Advisor',
    img: mega, fit: 'contain', bg: '#fff',
    points: [
      'Led a nonprofit focused on technology and sustainable development, spearheading planning for five global hackathons with 2,000+ participants and $1,000,000+ in prizes',
      'Grew and managed a team of 20+ student organizers',
    ],
  },
  {
    org: 'Yale Daily News',
    role: 'Production and Design Staff Member',
    img: ydn, fit: 'contain', bg: '#0f4d92',
    points: [
      'Curated 20+ pages of print issues for publication in America’s oldest college daily newspaper',
      'Collaborated with a staff of 100+ members to contribute to high-quality journalism',
    ],
  },
  {
    org: 'Yale Computer Society',
    role: 'Catalyst Mentee, Incubator Developer',
    img: ycs,
    points: ['Learned and applied web development and UI/UX design skills with fellow Yale students'],
  },
  {
    org: 'Yale University Diversified Investments',
    role: 'Member',
    img: yudi, fit: 'contain', bg: '#012456',
    points: ['Conducted market research and learned about financial analysis'],
  },
  {
    org: 'Yale Media, Entertainment & Sports Business Association',
    role: 'Member',
    img: ymesba,
    points: [
      'Explored career opportunities by connecting with leading figures in the sports industry',
      'Contributed to case studies in media, entertainment, and sports industries',
    ],
  },
  {
    org: 'Clash at Yale',
    role: 'Co-Founder and President',
    detail: 'An undergraduate Clash of Clans organization',
    img: clash, fit: 'contain', bg: '#fff',
    points: [
      'Founded and led a student organization for the Yale undergraduate community',
      'Organized and hosted biweekly meetings, events, and tournaments for Yale students interested in Clash of Clans',
    ],
  },
  {
    org: 'The Argo and The Argo Jr.',
    role: 'Staff Writer, Sports Section Editor, Tech Editor',
    img: argo, fit: 'contain', bg: '#fff',
    points: [
      'Workshopped article ideas in close collaboration with a team of staff writers',
      'Wrote, edited, digitally formatted, and published 100+ articles for the school newspapers',
    ],
  },
  {
    org: 'Rutgers Prep Speech and Debate Club',
    role: 'Member, Vice President, Coach, President',
    img: nsda, fit: 'contain', bg: '#fff',
    points: [
      'Harvard Student Agencies Debating World Cup Finalist (4/2022 – 4/2023)',
      'Led event planning for and coached Rutgers Prep’s first public forum debate tournament',
      'Competed in and judged numerous NSDA public forum debate tournaments',
    ],
  },
  {
    org: 'Rutgers Prep Orchestras',
    role: 'Orchestra Librarian, Concertmaster',
    img: orch,
    points: [
      'Organized, selected, and prepared sheet music for a 60-person orchestra program',
      'Achieved two “superior” adjudications in Music in the Parks competitions as a violinist',
    ],
  },
  {
    org: 'Huaxia Chinese School at Bridgewater',
    role: 'Teaching Assistant',
    img: chinese, fit: 'contain', bg: '#fff',
    points: [
      'Evaluated student assignments and provided assistance to lead instructors',
      'Interfaced with parents regarding student progress and learning outcomes',
    ],
  },
  {
    org: 'Rutgers Prep and Youth Code Foundation',
    role: 'Curriculum Developer, Lead Instructor',
    img: py,
    points: [
      'Developed and taught introductory and advanced Python curricula to 50 students',
      'Communicated with parents regarding students’ learning outcomes',
    ],
  },
  {
    org: 'Resilience, Inc.',
    role: 'App Developer',
    img: resilience, fit: 'contain', bg: '#fff',
    points: ['Designed the user interface for a social-emotional learning time manager web extension'],
  },
  {
    org: 'Rutgers Prep Tennis',
    role: 'Player, Captain',
    img: ten,
    points: ['Competed in tennis matches against other high schools in New Jersey'],
  },
  {
    org: 'Rutgers Prep Basketball',
    role: 'Player, Student Manager',
    img: bball,
    points: [
      'Contended with high school teams, recorded statistics, and calculated season averages; used statistics to positively influence in-game decisions',
    ],
  },
]

const Experiences = () => {
  return (
    <Page title="Experiences">
      <ol className="entries">
        {EXPERIENCES.map((e) => (
          <li key={e.org} className="entry" data-reveal>
            <Tile src={e.img} fit={e.fit} bg={e.bg} />
            <div className="entry__body">
              <h2 className="entry__org">{e.org}</h2>
              <p className="entry__role">{e.role}</p>
              {e.detail && <p className="entry__meta">{e.detail}</p>}
              <ul className="entry__points">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Page>
  )
}

export default Experiences
