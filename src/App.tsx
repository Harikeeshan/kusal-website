import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Trust } from './sections/Trust'
import { Services } from './sections/Services'
import { Testimonials } from './sections/Testimonials'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-blue-50 selection:bg-blue-100 dark:bg-slate-900">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
