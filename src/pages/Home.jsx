import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Services from '../sections/Services.jsx'
import Differentiators from '../sections/Differentiators.jsx'
import Process from '../sections/Process.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import FinalCTA from '../sections/FinalCTA.jsx'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentiators />
        <Process />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default Home
