import { useState } from "react"
import { disciplines } from "../data.js"

export default function Community() {
  const [index, setIndex] = useState(0)
  const current = disciplines[index]

  return (
    <section className="section" id="community">
      <div className="wrap">
        <div className="community-intro">
          <header className="section-head">
            <p className="kicker">Research community</p>
            <h2>Different disciplines. One scientific direction.</h2>
            <p className="lede">
              LUMIVEX NEURA LABS is assembling neuroscientists, doctoral and postdoctoral
              researchers, cognitive scientists, writers, and technology
              professionals. Select a discipline to see the work it holds.
            </p>
          </header>
          <figure className="shot">
            <img
              src="/research-community.jpg"
              alt="Three researchers in conversation around a table in a bright lab."
            />
          </figure>
        </div>
        <div className="discipline-layout">
          <div className="chips" role="list">
            {disciplines.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={i === index ? "chip is-on" : "chip"}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <article className="detail" aria-live="polite">
            <p className="kicker">Discipline</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
