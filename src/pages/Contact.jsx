import { ArrowRight, ChevronDown, Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useState } from 'react'
import Footer from '../components/Footer.jsx'
import SectionHeader from '../components/SectionHeader.jsx'

// Replace with actual WhatsApp number
const whatsappLink =
  "https://wa.me/919903175449?text=Hello%20Apex%20Fitness,%20I'm%20interested%20in%20joining." // Give gyms WhatsApp number here

const contactCards = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 98765 43210',
    note: 'Tap to Call',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'contact@apexfitness.com',
    note: "We'll respond within 24 hours.",
    href: 'mailto:contact@apexfitness.com',
  },
  {
    icon: MapPin,
    title: 'Address',
    value: 'APEX FITNESS',
    note: 'SAS FITNESS location, Kolkata, West Bengal',
    href: 'https://www.google.com/maps/place/SAS+FITNESS/@22.6080325,88.4184838,17z/data=!4m14!1m7!3m6!1s0x3a0275f4ccec75fd:0x94a857de245782e9!2sSAS+FITNESS!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64!3m5!1s0x3a0275f4ccec75fd:0x94a857de245782e9!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64',
    cta: 'View on Google Maps',
  },
  {
    icon: FaWhatsapp,
    title: 'WhatsApp',
    value: 'Chat With Us',
    note: 'Typically replies within 10 minutes.',
    href: whatsappLink,
    whatsapp: true,
  },
]

const faqs = [
  ['Do I need an appointment?', 'Walk-ins are welcome, but booking a free trial is recommended.'],
  ['Is parking available?', 'Yes. Bike parking is available.'],
  ['Can beginners join?', 'Absolutely. Our trainers work with every fitness level.'],
  ['Do you offer personal training?', 'Yes. Certified personal trainers are available.'],
  ['Is there a joining fee?', 'No. There is no joining fee.'],
]

function ContactHero() {
  return (
    /* ==========================================================
       CONTACT HERO
       Replace hero background image here
    ========================================================== */
    <section className="relative flex min-h-[58vh] items-center overflow-hidden px-5 pb-16 pt-32 sm:px-6 lg:px-8">
      <img
        src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1800"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#FF4D00]/35 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/70 to-[#FF4D00]/20" aria-hidden="true" />

      <div className="reveal relative z-10 mx-auto max-w-7xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.4em] text-[#FFD60A]">Start your journey</p>
        <h1 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">CONTACT US</h1>
        <p className="mt-7 max-w-2xl text-xl leading-9 text-[#F2F2F2]">
          We're here to help you start your fitness journey.
          <span className="block text-[#D7D7D7]">Reach out to us, schedule a visit, or book your free trial today.</span>
        </p>
        <a
          href="tel:+919876543210"
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-8 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_42px_rgba(255,77,0,0.35)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#ff641f] hover:shadow-[0_0_62px_rgba(255,77,0,0.55)]"
        >
          <Phone className="transition group-hover:rotate-12 group-hover:scale-110" size={19} aria-hidden="true" />
          Call Now
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-white/60 sm:flex" aria-hidden="true">
        Scroll
        <span className="h-10 w-px overflow-hidden rounded-full bg-white/15">
          <span className="block h-4 w-px animate-pulse bg-[#FF4D00]" />
        </span>
      </div>
    </section>
  )
}

function ContactInfo() {
  return (
    /* ==========================================================
       CONTACT INFORMATION
       Update contact details here
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="GET IN TOUCH" subtitle="Choose the most convenient way to reach us." />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map(({ icon: Icon, title, value, note, href, cta, whatsapp }, index) => {
            const cardContent = (
              <>
                <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl transition duration-500 group-hover:scale-110 ${
                  whatsapp
                    ? 'bg-[#25D366]/15 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white'
                    : 'bg-[#FF4D00]/10 text-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-white'
                }`}>
                  <Icon size={whatsapp ? 36 : 30} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold text-white">{title}</h2>
                <p className="mt-4 text-lg font-semibold text-white">{value}</p>
                <p className="mt-3 leading-7 text-[#BDBDBD]">{note}</p>
                {cta && <span className="mt-6 inline-flex text-sm font-bold uppercase tracking-[0.15em] text-[#FF4D00]">{cta}</span>}
              </>
            )

            if (whatsapp) {
              return (
                <article
                  key={title}
                  className="reveal group rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-[#FF4D00]/70 hover:shadow-[#FF4D00]/10"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  {cardContent}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#FF4D00] px-5 py-4 font-bold text-white shadow-[0_12px_30px_rgba(255,77,0,0.22)] transition duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#e64600] hover:shadow-[0_16px_42px_rgba(255,77,0,0.42)]"
                  >
                    <FaWhatsapp size={22} aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                </article>
              )
            }

            return (
              <a
                key={title}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="reveal group rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-[#FF4D00]/70 hover:shadow-[#FF4D00]/10"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                {cardContent}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function VisitGymContact() {
  return (
    /* ==========================================================
       GOOGLE MAP SECTION
       Replace iframe source with actual location
    ========================================================== */
    <section className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#FF4D00]/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="reveal reveal-left overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#1A1A1A] shadow-2xl shadow-black/40">
          {/* Replace Google Maps iframe src here */}
          <iframe
            title="Apex Fitness Google Map"
            src="https://www.google.com/maps?q=SAS%20FITNESS%2022.6081137,88.4209992&output=embed"
            className="h-[500px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="reveal reveal-right rounded-[2.25rem] border border-white/10 bg-[#1A1A1A]/75 p-8 backdrop-blur-xl lg:p-10">
          <span className="mb-5 block h-1 w-14 rounded-full bg-[#FF4D00]" aria-hidden="true" />
          <h2 className="font-heading text-5xl leading-none tracking-wide text-white sm:text-6xl">VISIT OUR GYM</h2>
          <p className="mt-6 text-lg leading-9 text-[#BDBDBD]">
            Come experience our premium facilities, meet our trainers, and explore everything Apex Fitness has to offer.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://www.google.com/maps/place/SAS+FITNESS/@22.6080325,88.4184838,17z/data=!4m14!1m7!3m6!1s0x3a0275f4ccec75fd:0x94a857de245782e9!2sSAS+FITNESS!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64!3m5!1s0x3a0275f4ccec75fd:0x94a857de245782e9!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4D00] px-7 py-4 font-bold text-white shadow-[0_0_35px_rgba(255,77,0,0.25)] transition hover:-translate-y-1 hover:bg-[#ff641f]"
            >
              <MapPin className="transition group-hover:-translate-y-1" size={18} aria-hidden="true" />
              Get Directions
            </a>
            <a
              href="tel:+919876543210"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:border-[#FF4D00] hover:bg-[#FF4D00]"
            >
              <Phone className="transition group-hover:rotate-12" size={18} aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function GymTimings() {
  return (
    /* ==========================================================
       GYM TIMINGS
       Update opening hours here
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="OPENING HOURS" subtitle="Train at a time that fits your schedule." />

        <article className="reveal mt-16 rounded-[2.25rem] border border-white/10 bg-white/[0.055] p-8 shadow-2xl shadow-black/30 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60 lg:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF4D00]/10 text-[#FF4D00]">
                <Clock size={31} aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-white">Monday – Saturday</h2>
            </div>
            <span className="h-1 w-20 rounded-full bg-[#FF4D00] sm:mt-8" aria-hidden="true" />
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#1A1A1A]/70 p-6">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FFD60A]">Morning</p>
              <p className="mt-3 text-2xl font-semibold text-white">5:00 AM – 1:00 PM</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#1A1A1A]/70 p-6">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FFD60A]">Evening</p>
              <p className="mt-3 text-2xl font-semibold text-white">4:00 PM – 10:00 PM</p>
            </div>
          </div>

          <div className="my-8 h-px bg-white/10" aria-hidden="true" />
          <div className="flex items-center justify-between gap-6">
            <p className="text-xl font-semibold text-white">Sunday</p>
            <p className="rounded-full bg-white/10 px-5 py-2 font-semibold text-[#BDBDBD]">Closed</p>
          </div>
        </article>
      </div>
    </section>
  )
}

function ContactFAQ() {
  const [open, setOpen] = useState(0)

  return (
    /* ==========================================================
       QUICK FAQ
       Edit frequently asked questions here
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="FREQUENTLY ASKED QUESTIONS" subtitle="Everything you need to know before visiting Apex Fitness." />

        <div className="reveal mt-14 space-y-4">
          {faqs.map(([question, answer], index) => (
            <div key={question} className={`overflow-hidden rounded-3xl border transition ${open === index ? 'border-[#FF4D00]/60 bg-[#FF4D00]/10' : 'border-white/10 bg-[#1A1A1A]/80'}`}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-lg font-semibold text-white"
                aria-expanded={open === index}
              >
                {question}
                <ChevronDown className={`shrink-0 text-[#FF4D00] transition duration-300 ${open === index ? 'rotate-180' : ''}`} size={22} aria-hidden="true" />
              </button>
              <div className={`grid transition-all duration-300 ${open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 leading-8 text-[#D7D7D7]">{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactCTA() {
  return (
    /* ==========================================================
       PREMIUM CTA
       Replace cinematic background image as needed
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="reveal relative mx-auto overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-24 text-center sm:px-10 lg:max-w-7xl">
        <img
          src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#FF4D00]/25 mix-blend-multiply" aria-hidden="true" />
        <div className="absolute inset-0 bg-black/72" aria-hidden="true" />
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#FF4D00]/25 blur-[90px]" aria-hidden="true" />
        <div className="absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-[#FFD60A]/15 blur-[90px]" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <Sparkles className="mx-auto mb-6 text-[#FFD60A]" size={34} aria-hidden="true" />
          <h2 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
            READY TO TAKE THE FIRST STEP?
          </h2>
          <p className="mt-7 text-2xl font-semibold text-white">Every transformation begins with a single decision.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:+919876543210"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#FF4D00] px-9 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_48px_rgba(255,77,0,0.42)] transition hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#ff641f]"
            >
              Book Free Trial
              <ArrowRight className="transition group-hover:translate-x-1" size={19} aria-hidden="true" />
            </a>
            <a
              href="tel:+919876543210"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-9 py-4 font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/15"
            >
              Call Now
              <Phone className="transition group-hover:rotate-12" size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <VisitGymContact />
      <GymTimings />
      <ContactFAQ />
      <ContactCTA />
      <Footer />
    </>
  )
}
