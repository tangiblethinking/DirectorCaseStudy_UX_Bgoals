import { useEffect } from 'react'
import { useScrollReveal } from './hooks'
import Nav      from './components/Nav'
import Hero     from './components/Hero'
import Impact   from './components/Impact'
import Context  from './components/Context'
import Research from './components/Research'
import Problems from './components/Problems'
import Strategy from './components/Strategy'
import Outcomes from './components/Outcomes'
import Roadmap  from './components/Roadmap'
import Footer   from './components/Footer'

export default function App() {
  useScrollReveal()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Impact />
        <Context />
        <Research />
        <Problems />
        <Strategy />
        <Outcomes />
        <Roadmap />
      </main>
      <Footer />
    </>
  )
}
