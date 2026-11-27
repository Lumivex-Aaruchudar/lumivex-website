import { explore } from "../data.js"

export default function Explore() {
  return (
    <section className="section" id="explore">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Explore</p>
          <h2>Research, writing, and contact.</h2>
          <p className="lede">
            Scientific perspectives, published writing, and a direct way to reach
            the lab.
          </p>
        </header>
        <div className="explore-grid">
          {explore.map((item) => {
            const Tag = item.href ? "a" : "article"
            return (
              <Tag className="explore-card" href={item.href} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span>{item.action}</span>
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
