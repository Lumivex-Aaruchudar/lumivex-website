export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">LUMIVEX NEURA LABS · Science arm of Aaruchudar</p>
          <h1>Illuminating the Future Intelligence</h1>
          <p className="lede">
            LUMIVEX NEURA LABS advances the science of human intelligence through
            research and development: structured observation, careful method, and
            a record that can be studied again.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#research">
              Explore research
            </a>
            <a className="btn btn-line" href="#participate">
              Be a part of research
            </a>
          </div>
        </div>
        <img
          className="hero-logo"
          src="/logo-full.png"
          alt="LUMIVEX NEURA LABS. Illuminating the Future Intelligence."
        />
      </div>
    </section>
  )
}
