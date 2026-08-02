import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import RevealProvider from './components/RevealProvider.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import WhatsIncluded from './components/WhatsIncluded.jsx'
import SocialProof from './components/SocialProof.jsx'
import Testimonials from './components/Testimonials.jsx'
import About from './components/About.jsx'
import Trainers from './components/Trainers.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import MembershipPage from './components/MembershipPage.jsx'
import Programs from './pages/Programs.jsx'
import OnlineConsultation from './pages/OnlineConsultation.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const currentPath = window.location.pathname

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0A0A0A] text-white">
      <RevealProvider />
      <Navbar />
      {currentPath === '/membership' ? (
        <MembershipPage />
      ) : currentPath === '/programs' ? (
        <Programs />
      ) : currentPath === '/online-consultation' ? (
        <OnlineConsultation />
      ) : currentPath === '/contact' ? (
        <Contact />
      ) : (
        <>
          <Hero />
          <WhyChoose />
          <WhatsIncluded />
          <SocialProof />
          <Testimonials />
          <About />
          <Trainers />
          <CTA />
          <Footer />
        </>
      )}
    </main>
  )
}
