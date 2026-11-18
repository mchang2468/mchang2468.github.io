import { Page } from '../../components.jsx'
import { LinkList } from '../projects/index.jsx'

const PAPERS = [
  {
    name: 'Amazon Product Data Research Paper',
    links: [{ label: 'Read the paper', href: 'https://tinyurl.com/c4jwj83c' }],
  },
  {
    name: 'Men’s College Basketball Statistical Analysis',
    links: [{ label: 'Read the paper', href: 'https://drive.google.com/file/d/16n3mzKcAcFK9KoUCvZGLEqwJBfo4yJGg/view?usp=sharing' }],
  },
]

const Research = () => {
  return (
    <Page title="Research">
      <LinkList projects={PAPERS} />
    </Page>
  )
}

export default Research
