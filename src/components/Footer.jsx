import { navLinks } from "../data.js"

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img
            className="footer-logo"
            src="/logo-full.png"
            alt="LUMIVEX NEURA LABS. Illuminating the Future Intelligence."
          />
          <p className="footer-tag">Illuminating the Future Intelligence</p>
        </div>
        <nav aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#join">Join the community</a>
          <a href="#participate">Be a part of research</a>
        </nav>
        <p className="footer-note">
          LUMIVEX NEURA LABS is the scientific research arm of Aaruchudar. Research records are handled
          with informed consent, privacy, and purpose. Notes sent from this
          preview stay in the browser until a form endpoint is connected.
        </p>
      </div>
    </footer>
  )
}
