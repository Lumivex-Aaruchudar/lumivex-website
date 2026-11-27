import { useState } from "react"
import { steps, visionPoints } from "../data.js"

const modes = [
  { id: "research", label: "Research" },
  { id: "development", label: "Development" },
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
          <h2>One programme. Research and development together.</h2>
          <p className="lede">
            Research asks how cognitive performance changes across dimensions and
            across time. Development turns those questions into a method: how an
            observation is collected, compared, and documented.
          </p>
        </header>
        <figure className="shot shot-portrait">
          <img
            src="/research-work.jpg"
            alt="A researcher reviewing an abstract navy and gold waveform on a tablet."
          />
        </figure>
      </div>
      <div className="wrap">
        <div className="tabs" role="tablist" aria-label="Research and development">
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
            <p className="kicker">{mode === "research" ? "Research" : "Development"}</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
          </article>
        </div>
      </div>
      <div className="wrap framework-band">
        <p className="stat">26</p>
        <div>
          <h3>Primary parameters in development.</h3>
          <p>
            A proprietary set of 26 defined parameters organises selected
            dimensions of cognitive performance, so observations can be recorded
            and compared with one method. The aim is a record, not a score for
            its own sake.
          </p>
          <p>
            Parameter definitions, validation status, and any patent statement
            will be published only when they have been scientifically verified.
          </p>
        </div>
      </div>
    </section>
  )
}
