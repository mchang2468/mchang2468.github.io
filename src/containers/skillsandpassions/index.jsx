import { Page } from '../../components.jsx'

const GROUPS = [
  {
    title: 'Programming',
    items: [
      'R', 'Python', 'SQL', 'Java', 'C', 'UNIX', 'HTML', 'CSS', 'JavaScript', 'React', 'LaTeX',
      'AI/ML', 'Data Visualization', 'Statistical Analysis', 'UI/UX and Product Design',
    ],
  },
  {
    title: 'Software',
    items: [
      'Tableau', 'Domo', 'Git', 'GitHub', 'VS Code', 'Replit', 'Jupyter Notebooks', 'RStudio',
      'Eclipse IDE', 'Figma', 'Canva', 'Hostinger', 'Wix', 'Adobe InDesign', 'Adobe Photoshop',
      'Notion', 'Synergy Sports Analytics', 'KenPom', 'Sports Reference', 'Google Suite',
      'Microsoft Office Suite', 'Claude', 'ChatGPT', 'Microsoft Copilot', 'Google Gemini',
    ],
  },
  {
    title: 'Languages',
    items: ['English (fluent)', 'Mandarin Chinese (proficient)', 'French (proficient)'],
  },
  {
    title: 'Passions',
    items: [
      'Classical music (violin, piano)', 'Basketball', 'Tennis', 'Traveling', 'Calisthenics',
      'Soccer', 'Frisbee', 'Esports', 'Graphic design',
    ],
  },
]

const SkillsAndPassions = () => {
  return (
    <Page title="Skills & Passions">
      <div className="skills">
        {GROUPS.map((g) => (
          <section key={g.title} className="skills__group" data-reveal>
            <h2 className="section-title">{g.title}</h2>
            <ul className="chips chips--lg">
              {g.items.map((i, n) => (
                <li key={i} className="chip" style={{ '--i': n }}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  )
}

export default SkillsAndPassions
