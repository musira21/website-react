import { useEffect } from 'react'
import Hero from './components/Hero'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import Snapshot from './components/Snapshot'
import Contact from './components/Contact'

function App() {
  useEffect(() => {
    document.title = 'Kim Jang Hwan | Executive Portfolio'
  }, [])

  return (
    <main className="min-h-screen bg-page text-primary">
      <Hero />
      <Expertise />
      <Projects />
      <Snapshot />
      <Contact />
    </main>
  )
}

export default App
