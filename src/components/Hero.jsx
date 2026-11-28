import { asset } from "../asset.js"

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">LUMIVEX NEURA LABS · Research arm of Aaruchudar</p>
          <h1>Advancing the science of human intelligence.</h1>
          <p className="manifesto">
            Science is the foundation. Data is the language. Human intelligence is the focus.
          </p>
          <p className="lede">
            LUMIVEX NEURA LABS is the research and scientific development arm of
            Aaruchudar. The lab studies human intelligence through neuroscience,
            structured data, and continuous research: how cognition functions,
            develops, and changes.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#research">
              Explore our research
            </a>
            <a className="btn btn-line" href="#join">
              Join our research community
            </a>
          </div>
        </div>
        <img
          className="hero-logo"
          src={asset("logo-full.png")}
          alt="LUMIVEX NEURA LABS. Illuminating the Future Intelligence."
        />
      </div>
    </section>
  )
}
