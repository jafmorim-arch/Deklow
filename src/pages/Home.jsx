import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Services from '../sections/Services.jsx'
import Differentials from '../sections/Differentials.jsx'
import Process from '../sections/Process.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import CTA from '../sections/CTA.jsx'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default Home
