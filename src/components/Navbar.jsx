import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'Membership', href: '/membership' },
  { label: 'Programs', href: '/programs' },
  { label: 'Trainers', href: '/#trainers' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Success Stories', href: '/#success-stories' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const firstMobileLinkRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    /* ==========================================================
       PREVENT BACKGROUND SCROLL
       Locks the page while the full-screen mobile drawer is open
    ========================================================== */
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : previousOverflow

    if (open) {
      window.setTimeout(() => firstMobileLinkRef.current?.focus(), 120)
    }

    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-[9999] border-b transition-all duration-500 ${scrolled || open ? 'border-white/10 bg-[#0A0A0A]/95 shadow-2xl shadow-black/20 backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
      <nav className="relative z-[10000] mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-14" aria-label="Main navigation">
        <a href="/#home" className="group flex items-center gap-2" aria-label="APEX Fitness home">
          <span className="grid h-9 w-9 -skew-x-12 place-items-center bg-[#FF4D00] font-heading text-2xl leading-none text-white transition-transform duration-300 group-hover:skew-x-0">A</span>
          <span className="font-heading text-[2rem] leading-none tracking-[0.08em]">APEX</span>
        </a>

        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="nav-link text-[0.72rem] font-semibold uppercase tracking-[0.13em] text-white/70 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <a href="/membership#plans" className="hidden rounded-full bg-[#FF4D00] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] shadow-[0_8px_30px_rgba(255,77,0,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff641f] hover:shadow-[0_12px_35px_rgba(255,77,0,0.4)] xl:inline-flex">
          Join Now
        </a>

        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition duration-300 hover:rotate-90 hover:border-[#FF4D00]/60 hover:bg-[#FF4D00] xl:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* ==========================================================
         MOBILE NAVIGATION DRAWER
         Full-screen overlay for mobile devices
      ========================================================== */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[9998] h-[100dvh] w-full overflow-hidden bg-[#0A0A0A]/98 backdrop-blur-xl transition-all duration-400 ease-[cubic-bezier(.2,.75,.25,1)] xl:hidden ${
          open ? 'visible translate-x-0 opacity-100' : 'invisible translate-x-full opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,77,0,0.16),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(255,214,10,0.08),transparent_28%)]" aria-hidden="true" />

        <div className="relative flex h-full flex-col px-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-24 sm:px-10 sm:pt-28">
          <div className="flex min-h-0 flex-1 flex-col justify-center gap-1 py-4">
            {links.map((link, index) => (
              <a
                key={link.label}
                ref={index === 0 ? firstMobileLinkRef : null}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mobile-link border-b border-white/10 py-2.5 font-heading text-[clamp(1.85rem,8vw,3.45rem)] leading-[0.95] tracking-wide text-white/90 outline-none transition duration-300 hover:translate-x-2 hover:text-[#FF4D00] focus-visible:text-[#FF4D00] focus-visible:ring-2 focus-visible:ring-[#FF4D00]/50 sm:py-3"
                style={{ transitionDelay: open ? `${index * 45}ms` : '0ms' }}
              >
                <span className="mr-4 align-middle font-sans text-[0.62rem] text-[#FF4D00]">0{index + 1}</span>{link.label}
              </a>
            ))}
          </div>

          <a href="/membership#plans" onClick={() => setOpen(false)} className="mb-3 flex w-full items-center justify-center rounded-full bg-[#FF4D00] px-7 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[0_0_36px_rgba(255,77,0,0.32)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff641f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]/60">
            Join Now
          </a>
        </div>
      </div>
    </header>
  )
}
