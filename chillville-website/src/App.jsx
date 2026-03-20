import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Nutrition from './components/Nutrition'
import Events from './components/Events'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-arctic-white font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Nutrition />
        <Events />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
