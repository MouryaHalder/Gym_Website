import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0A0A0A]">
      <video className="absolute inset-0 -z-30 h-full w-full object-cover object-[58%_center]" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2000&q=85" aria-hidden="true">
        <source src="https://videos.pexels.com/video-files/4761426/4761426-hd_1920_1080_25fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-20 bg-black/65" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,.92)_0%,rgba(10,10,10,.55)_45%,rgba(10,10,10,.2)_100%)]" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-30" />

      <div className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-32 sm:px-8 lg:px-10 xl:px-14">
        <div className="max-w-5xl">
          <div className="hero-enter mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            <span className="h-px w-10 bg-[#FF4D00]" />
            Built for more
          </div>

          <h1 className="hero-enter hero-delay-1 font-heading text-[clamp(4.2rem,11.5vw,10.5rem)] leading-[0.78] tracking-[-0.02em] text-white">
            Transform Your Body.<br />
            <span className="text-outline">Transform Your Life.</span>
          </h1>

          <div className="hero-enter hero-delay-2 mt-7 flex max-w-3xl flex-col items-start gap-7 border-l border-white/25 pl-5 sm:mt-9 sm:pl-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Join a community dedicated to strength, health, confidence, and achieving your fitness goals with world-class trainers and equipment.
            </p>
            <a href="#membership" className="group flex shrink-0 items-center gap-3 rounded-full bg-[#FF4D00] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] shadow-[0_12px_40px_rgba(255,77,0,.3)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#ff641f] hover:shadow-[0_18px_50px_rgba(255,77,0,.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD60A]">
              Start Today
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-5 hidden items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/50 sm:flex sm:left-8 lg:left-10 xl:left-14">
        <ArrowDown size={16} className="animate-bounce text-[#FF4D00]" />
        Discover your strength
      </div>
      <div className="absolute bottom-6 right-5 hidden items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-white/40 md:flex sm:right-8 lg:right-10 xl:right-14">
        <span>Est.</span><span className="text-[#FFD60A]">2026</span>
      </div>
    </section>
  )
}
