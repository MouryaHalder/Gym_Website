import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'

const quickLinks = ['Home', 'Membership', 'Programs', 'Trainers', 'Gallery', 'Contact']
const programs = ['Weight Training', 'CrossFit', 'Strength', 'Cardio', 'Nutrition', 'Personal Training']
const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#050505] px-5 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <a href="#" aria-label="Apex home" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF4D00] font-heading text-2xl tracking-wide text-white">
                A
              </span>
              <span className="font-heading text-4xl tracking-wide text-white">APEX</span>
            </a>
            <p className="mt-6 max-w-sm leading-8 text-[#BDBDBD]">
              A premium training club built for strength, confidence, and long-term transformation.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#BDBDBD] transition hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.28em] text-white">Quick Links</h3>
            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#BDBDBD] transition hover:text-[#FF4D00]">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.28em] text-white">Programs</h3>
            <ul className="mt-6 space-y-4">
              {programs.map((program) => (
                <li key={program}>
                  <a href="#membership" className="text-[#BDBDBD] transition hover:text-[#FF4D00]">{program}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.28em] text-white">Contact</h3>
            <div className="mt-6 space-y-5 text-[#BDBDBD]">
              <p className="flex gap-3"><Phone className="mt-1 text-[#FF4D00]" size={18} aria-hidden="true" /> +91 98765 43210</p>
              <p className="flex gap-3"><Mail className="mt-1 text-[#FF4D00]" size={18} aria-hidden="true" /> hello@apexfitness.com</p>
              <p className="flex gap-3"><MapPin className="mt-1 text-[#FF4D00]" size={18} aria-hidden="true" /> 21 Elite Avenue, Mumbai, India</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-white/10 px-5 py-3 font-semibold text-white transition hover:border-[#FF4D00] hover:bg-[#FF4D00]"
              >
                Google Maps
              </a>
              <div>
                <p className="font-semibold text-white">Opening Hours</p>
                <p className="mt-2">Monday - Saturday</p>
                <p>5:00 AM – 1:00 PM</p>
                <p>4:00 PM – 10:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-[#888] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Apex Fitness. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#" className="transition hover:text-white">Privacy Policy</a>
            <a href="#" className="transition hover:text-white">Terms</a>
            {/* <span>Designed by mourya_here</span> */}
          </div>
        </div>
      </div>
    </footer>
  )
}
