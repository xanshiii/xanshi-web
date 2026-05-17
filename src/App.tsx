import { FeaturesGrid } from './components/FeaturesGrid'
import { Footer } from './components/Footer'
import { GridBackground } from './components/GridBackground'
import { Hero } from './components/Hero'
import { LivingLogStream } from './components/LivingLogStream'
import { Nav } from './components/Nav'

function App() {
  return (
    <div className="relative flex min-h-svh flex-col">
      <GridBackground />
      <LivingLogStream />
      <div className="relative z-10 flex flex-1 flex-col">
        <Nav />
        <main className="flex-1">
          <Hero />
          <FeaturesGrid />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
