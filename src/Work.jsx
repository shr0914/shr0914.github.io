import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projects } from './data.js'

function Project({ p }) {
  const [open, setOpen] = useState(false)
  const [demoOn, setDemoOn] = useState(false)
  const panelId = `${p.id}-details`

  return (
    <li className="project">
      <div className="project__head">
        <h3 className="project__title">{p.title}</h3>
        <span className="project__year">{p.year}</span>
      </div>
      <p className="project__summary">{p.summary}</p>

      <button
        className="project__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Hide details' : 'Show details'}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="project__details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="project__inner">
              <ul className="project__did">
                {p.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="project__stack">Built with {p.stack}</p>
              {p.note && <p className="project__note">{p.note}</p>}
              {p.links.length > 0 && (
                <p className="project__links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {p.demo && (
        <div className="demo">
          {demoOn ? (
            <iframe src={p.demo} title={`${p.title} live demo`} loading="lazy" />
          ) : (
            <button className="demo__start" onClick={() => setDemoOn(true)}>
              Try the classifier here
              <span>Loads the model in your browser</span>
            </button>
          )}
        </div>
      )}
    </li>
  )
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <h2 className="section__title" id="work-title">Selected work</h2>
      <ul className="projects">
        {projects.map((p) => (
          <Project key={p.id} p={p} />
        ))}
      </ul>
    </section>
  )
}
