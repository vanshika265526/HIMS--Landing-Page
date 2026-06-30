import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Features from './components/sections/Features'
import Workflow from './components/sections/Workflow'
import Solutions from './components/sections/Solutions'
import WhyChoose from './components/sections/WhyChoose'
import DashboardPreview from './components/sections/DashboardPreview'
import Statistics from './components/sections/Statistics'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'
import LoginCTA from './components/sections/LoginCTA'

/**
 * Avani HIMS (HospitalOS) — Marketing Landing Page
 * All content sourced from product documentation.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Workflow />
        <Solutions />
        <WhyChoose />
        <DashboardPreview />
        <Statistics />
        <Testimonials />
        <FAQ />
        <Contact />
        <LoginCTA />
      </main>
      <Footer />
    </div>
  )
}
