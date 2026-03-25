import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-stone-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
