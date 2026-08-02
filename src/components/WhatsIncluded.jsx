import { Apple, Car, Dumbbell, LockKeyhole, ShowerHead, UserRoundCheck } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const inclusions = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    description: 'Premium strength, cardio, and functional training zones.',
  },
  {
    icon: Apple,
    title: 'Nutrition Guidance',
    description: 'Simple, sustainable guidance built around your lifestyle.',
  },
  {
    icon: UserRoundCheck,
    title: 'Personal Trainer',
    description: 'Expert coaching support to sharpen your technique.',
  },
  {
    icon: ShowerHead,
    title: 'Locker Rooms',
    description: 'Clean private spaces designed for comfort and speed.',
  },
  {
    icon: Car,
    title: 'Free Parking',
    description: 'Easy access so training fits naturally into your day.',
  },
  {
    icon: LockKeyhole,
    title: 'Member Access',
    description: 'Flexible training windows for early risers and night lifters.',
  },
]

export default function WhatsIncluded() {
  return (
    <section id="membership" className="relative px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="WHAT'S INCLUDED"
          subtitle="Everything your membership gives you."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {inclusions.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="reveal group flex min-h-48 items-start gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60 hover:bg-[#1A1A1A]"
              style={{ transitionDelay: `${index * 55}ms` }}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFD60A]/10 text-[#FFD60A] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-[#FF4D00] group-hover:text-white">
                <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-7 text-[#BDBDBD]">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
