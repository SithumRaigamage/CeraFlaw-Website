import { SmoothScroll } from './components/SmoothScroll'
import { Nav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { Context } from './sections/Context'
import { HowItWorks } from './sections/HowItWorks'
import { Defects } from './sections/Defects'
import { Product } from './sections/Product'
import { Why } from './sections/Why'
import { ForSriLanka } from './sections/ForSriLanka'
import { Partner } from './sections/Partner'
import { Pricing } from './sections/Pricing'
import { Developers } from './sections/Developers'
import { Team } from './sections/Team'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-kiln">
        Skip to content
      </a>
      <SmoothScroll />
      <Nav />
      <main id="main">
        <Hero />
        <Context />
        <HowItWorks />
        <Defects />
        <Product />
        <Why />
        <ForSriLanka />
        <Partner />
        <Pricing />
        <Developers />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
