import { FeaturesGrid } from './components/FeaturesGrid'
import { Footer } from './components/Footer'
import { GridBackground } from './components/GridBackground'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'

function App() {
  return (
    <div className="relative flex min-h-svh flex-col">
      <GridBackground />
      <Nav />
      <main className="flex-1">
        <Hero />
        <FeaturesGrid />
      </main>
      <Footer />
    </div>
  )
}

export default App
