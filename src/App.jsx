import { useSmoothScroll } from './lib/smoothScroll'
import { LanguageProvider } from './lib/i18n'
import Nav from './components/Nav'
import ScrubHero from './components/ScrubHero'
import BeforeAfter from './components/BeforeAfter'
import HowItWorks from './components/HowItWorks'
import System from './components/System'
import Quote from './components/Quote'
import Footer from './components/Footer'

export default function App() {
  useSmoothScroll()
  return (
    <LanguageProvider>
      <Nav />
      <main>
        <ScrubHero />
        <BeforeAfter />
        <HowItWorks />
        <System />
        <Quote />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
