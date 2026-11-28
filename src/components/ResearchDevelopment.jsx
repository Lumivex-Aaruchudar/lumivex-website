import { useState } from "react"
import { asset } from "../asset.js"
import { aims, foundations, steps, visionPoints } from "../data.js"

const modes = [
  { id: "research", label: "Research vision" },
  { id: "development", label: "Scientific approach" },
]

export default function ResearchDevelopment() {
  const [mode, setMode] = useState("research")
  const [index, setIndex] = useState(0)
  const items = mode === "research" ? visionPoints : steps
  const current = items[index] ?? items[0]

  const chooseMode = (next) => {
    setMode(next)
    setIndex(0)
  }

  return (
    <section className="section section-tint" id="research">
      <div className="wrap rd-intro">
        <header className="section-head">
          <p className="kicker">Research & Development</p>
          <h2>A longitudinal and multidimensional record of human intelligence.</h2>
          <p className="lede">
            Cognitive performance is not one measurement. The research vision is
            a structured body of human intelligence data, studied across
            dimensions and across time.
          </p>
        </header>
        <figure className="shot shot-portrait">
          <img
            src={asset("research-work.jpg")}
            alt="A researcher reviewing an abstract navy and gold waveform on a tablet."
          />
        </figure>
      </div>
      <div className="wrap principle-row">
        {foundations.map((item) => (
          <article key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
      <div className="wrap band-follow">
        <p className="lede band-intro">
          {mode === "research"
            ? "How cognitive performance can be understood through several dimensions, and through records kept over time."
            : "From individual measurements to meaningful intelligence data. The approach is structured collection, organisation, and analysis."}
        </p>
        <div className="tabs" role="tablist" aria-label="Research vision and scientific approach">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={mode === item.id ? "is-on" : undefined}
              onClick={() => chooseMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="split-work">
          <div className="choice-list" role="tablist" aria-label={mode === "research" ? "Research directions" : "Development steps"}>
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={i === index ? "choice is-on" : "choice"}
                onClick={() => setIndex(i)}
              >
                <span>{item.n ?? `0${i + 1}`}</span>
                {item.title}
              </button>
            ))}
          </div>
          <article className="detail" aria-live="polite">
            <p className="kicker">{mode === "research" ? "Research vision" : "Scientific approach"}</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
          </article>
        </div>
      </div>
      <div className="wrap framework-band">
        <p className="stat">26</p>
        <div>
          <h3>A structured approach of 26 primary parameters.</h3>
          <p>
            A proprietary framework of 26 defined primary parameters organises
            selected dimensions of cognitive performance. Observations can be
            recorded, analysed, and compared through one method. The aim is a
            meaningful record for scientific investigation, not a score on its own.
          </p>
          <p>
            Detailed parameter definitions, validation status, and any
            patent-related statement will be published only when the work has
            been scientifically patented and verified.
          </p>
        </div>
      </div>
      <div className="wrap band-follow">
        <header className="section-head">
          <p className="kicker">Human intelligence data initiative</p>
          <h2>Structured records. Meaningful patterns.</h2>
          <p className="lede">
            Human intelligence cannot be understood from an isolated measurement.
            The initiative is an organised architecture for cognitive data:
            individual records, observations over time, and datasets that stay
            reliable, analysable, and responsibly held.
          </p>
        </header>
        <div className="principle-row">
          {aims.map((item) => (
            <article key={item.n}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <blockquote className="pull">
          <p>
            The future of this research will be shaped by the questions that are
            asked, and by the quality, consistency, and depth of the data
            available to answer them.
          </p>
        </blockquote>
      </div>
    </section>
  )
}
