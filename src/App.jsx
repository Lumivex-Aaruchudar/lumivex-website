import About from "./components/About.jsx"
import Community from "./components/Community.jsx"
import Explore from "./components/Explore.jsx"
import Footer from "./components/Footer.jsx"
import Header from "./components/Header.jsx"
import Hero from "./components/Hero.jsx"
import Join from "./components/Join.jsx"
import ResearchDevelopment from "./components/ResearchDevelopment.jsx"

export default function App() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <main id="content">
        <Hero />
        <About />
        <ResearchDevelopment />
        <Community />
        <Join />
        <Explore />
      </main>
      <Footer />
    </>
  )
}
