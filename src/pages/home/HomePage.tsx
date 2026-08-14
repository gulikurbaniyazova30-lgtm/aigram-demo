import { Footer } from '../../components/layout/Footer'
import { Header } from '../../components/layout/Header'
import { Conversation } from '../../components/sections/Conversation'
import { Crm } from '../../components/sections/Crm'
import { FinalCta } from '../../components/sections/FinalCta'
import { Hero } from '../../components/sections/Hero'
import { Languages } from '../../components/sections/Languages'
import { Problem } from '../../components/sections/Problem'
import { Roadmap } from '../../components/sections/Roadmap'
import { Safety } from '../../components/sections/Safety'
import { Scenarios } from '../../components/sections/Scenarios'
import { Uzbekistan } from '../../components/sections/Uzbekistan'
import { Journey } from '../../components/sections/journey/Journey'

/** Порядок секций — как в макете: 12 блоков от hero до футера. */
export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Journey />
        <Conversation />
        <Crm />
        <Safety />
        <Languages />
        <Scenarios />
        <Roadmap />
        <Uzbekistan />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
