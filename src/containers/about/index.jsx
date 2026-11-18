import nyc from './nyc.jpeg'
import { Page } from '../../components.jsx'

const About = () => {
  return (
    <Page title="About" wide>
      <div className="about">
        <figure className="about__photo" data-reveal>
          <img src={nyc} alt="Michael Chang in Times Square, New York City" />
        </figure>
        <div className="about__text" data-reveal>
          <p className="about__lead">
            My name is Michael Chang, and I am from Bridgewater, New Jersey.
          </p>
          <p>
            I am a sophomore undergraduate student at Yale University studying statistics and
            data science.
          </p>
          <p>My favorite sports are basketball and tennis.</p>
          <p>Most importantly, I hope to make a positive, lasting impact on the world.</p>
        </div>
      </div>
    </Page>
  )
}

export default About
