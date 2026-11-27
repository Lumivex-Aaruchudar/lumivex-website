export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <figure className="shot">
          <img
            src="/lab-study.jpg"
            alt="A quiet laboratory, with a gold network model of a brain on the monitor."
          />
        </figure>
        <div>
          <header className="section-head">
            <p className="kicker">About</p>
            <h2>Where neuroscience meets scientific development.</h2>
          </header>
          <div className="prose">
            <p>
              Human intelligence is complex, multidimensional, and constantly
              evolving. Understanding it takes systematic research, more than one
              discipline, and the patience to watch a pattern across time.
            </p>
            <p>
              LUMIVEX NEURA LABS is the research and scientific development arm of
              Aaruchudar. The lab connects neuroscience, cognitive research,
              technology, and scientific documentation.
            </p>
            <p>
              The shared objective is a structured account of human cognitive
              performance: how it functions, how it develops, and how it changes.
            </p>
          </div>
        </div>
      </div>
      <div className="wrap principle-row">
        <article>
          <h3>Science</h3>
          <p>The questions, the methods, and the standard a result has to meet.</p>
        </article>
        <article>
          <h3>Development</h3>
          <p>Frameworks and methods refined as the evidence and the science move.</p>
        </article>
        <article>
          <h3>Intelligence</h3>
          <p>Cognitive performance studied as many dimensions, not one score.</p>
        </article>
      </div>
    </section>
  )
}
