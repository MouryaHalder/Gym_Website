import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="reveal relative mx-auto min-h-[520px] max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#1A1A1A] px-6 py-20 text-center shadow-2xl shadow-black/50 sm:px-12 lg:px-20">
        <img
          src="https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,77,0,0.24),transparent_48%)]" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.38em] text-[#FFD60A]">Your next era starts here</p>
          <h2 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
            READY TO CHANGE
            <span className="block text-outline">YOUR LIFE?</span>
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#D7D7D7]">
            Join hundreds of members building stronger, healthier lives every day.
          </p>
          <a
            href="#membership"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-9 py-4 text-base font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_40px_rgba(255,77,0,0.38)] transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#ff641f] hover:shadow-[0_0_60px_rgba(255,77,0,0.55)]"
          >
            Start Today
            <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
