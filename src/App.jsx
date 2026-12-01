import { MotionConfig } from 'motion/react'
import Hero from './Hero.jsx'
import Work from './Work.jsx'
import { me, skills } from './data.js'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">Skip to work</a>
      <nav className="nav" aria-label="Main">
        <a href="#top" className="nav__home">{me.name}</a>
        <div className="nav__links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <Hero />
        <Work />

        <section className="section" id="about" aria-labelledby="about-title">
          <h2 className="section__title" id="about-title">About</h2>
          <div className="about">
            <p className="about__text">
              I'm based in Kuching, in the last semester of my Computer Science degree at
              Swinburne Sarawak, majoring in AI. Most AI projects stop at a notebook. I like taking
              them further: a clean interface, a model that runs on your own device, and a page
              that works on your phone.
            </p>
            <dl className="skills">
              {skills.map(([area, list]) => (
                <div key={area} className="skills__row">
                  <dt>{area}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <h2 className="section__title" id="contact-title">Contact</h2>
          <p className="contact__lead">Email for inquiries.</p>
          <a className="contact__email" href={`mailto:${me.email}`}>{me.email}</a>
          <p className="contact__links">
            <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={me.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Built with React and Vite by {me.name}.</p>
      </footer>
    </MotionConfig>
  )
}
