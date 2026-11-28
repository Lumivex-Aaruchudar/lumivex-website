import { useEffect, useState } from "react"
import { asset } from "../asset.js"
import { navLinks } from "../data.js"

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1080) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", onResize)
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", onResize)
      document.body.style.overflow = ""
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={scrolled || open ? "site-header is-scrolled" : "site-header"}>
      <div className="wrap header-bar">
        <a className="logo" href="#top" onClick={close} aria-label="LUMIVEX NEURA LABS">
          <img src={asset("logo-mark.png")} alt="" />
          <span className="logo-name">
            <span>
              LUMIVE<span className="logo-x">X</span>
            </span>
            <span className="logo-labs">NEURA LABS</span>
          </span>
        </a>
        <div className="header-end">
          <nav id="site-menu" className={open ? "nav-panel is-open" : "nav-panel"}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={close}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-primary nav-cta" href="#join" onClick={close}>
            Join
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  )
}
