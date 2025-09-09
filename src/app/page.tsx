import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import About from '@/components/About'
import Projects from '@/components/Projects'
import ClientLogos from '@/components/ClientLogos'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import ParallaxImages from '@/components/ParallaxImages'
import FAQ from '@/components/FAQ'
import RecentEvents from '@/components/RecentEvents'
import ConsultationCTA from '@/components/ConsultationCTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800">
      <Navigation />
      <Hero />
      <Stats />
      <About />
      <ParallaxImages />
      <Projects />
      <ClientLogos />
      <Services />
      <RecentEvents />
      <ConsultationCTA />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
