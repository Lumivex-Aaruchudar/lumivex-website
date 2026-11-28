import { asset } from "../asset.js"

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <figure className="shot">
          <img
            src={asset("lab-study.jpg")}
            alt="A quiet laboratory, with a gold network model of a brain on the monitor."
          />
        </figure>
        <div>
          <header className="section-head">
            <p className="kicker">About</p>
            <h2>Where neuroscience meets data science.</h2>
          </header>
          <div className="prose">
            <p>
              Human intelligence is complex, multidimensional, and constantly
              evolving. Understanding it takes more than an isolated observation.
              It takes systematic research, reliable data, and the ability to see
              a pattern over time.
            </p>
            <p>
              As the scientific research arm of Aaruchudar, LUMIVEX NEURA LABS is
              building a research ecosystem that connects neuroscience with data
              science, cognitive research, technology, and scientific documentation.
            </p>
            <p>
              The shared objective is a structured, scientifically informed account
              of human cognitive performance. The future of that work depends on
              how carefully the data is collected, organised, studied, and interpreted.
            </p>
          </div>
        </div>
      </div>
      <div className="wrap principle-row">
        <article>
          <h3>Science</h3>
          <p>The foundation. Questions, methods, and the standard a result has to meet.</p>
        </article>
        <article>
          <h3>Data</h3>
          <p>The language. Structured records that can be compared, studied, and extended.</p>
        </article>
        <article>
          <h3>Intelligence</h3>
          <p>The focus. Cognitive performance studied as many dimensions, not one score.</p>
        </article>
      </div>
    </section>
  )
}
