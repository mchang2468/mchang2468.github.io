import { Page } from '../../components.jsx'

const AWARDS = [
  'AP Scholar with Distinction',
  'Class of 1876 Prize in Mathematics',
  'New Jersey Council for the Social Studies Award',
  'The Jane H. Herbert French Prize',
  'Highest Academic Honors',
  'Community Service Award',
  '3-Time ACSL Senior Division Finalist',
  'August H. Daviet Scholarship',
  'MEGA Hackathon 2022: Business Innovator Award Winner',
]

const AwardsAndHonors = () => {
  return (
    <Page title="Awards & Honors">
      <ul className="awards">
        {AWARDS.map((a) => (
          <li key={a} className="awards__item" data-reveal>{a}</li>
        ))}
      </ul>
    </Page>
  )
}

export default AwardsAndHonors
