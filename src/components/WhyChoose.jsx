import { Dumbbell, Medal, NotebookTabs, UsersRound } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const features = [
  {
    icon: Dumbbell,
    title: 'Elite Equipment',
    description: 'Latest imported machines for every workout style.',
  },
  {
    icon: Medal,
    title: 'Certified Coaches',
    description: 'Internationally certified trainers with years of experience.',
  },
  {
    icon: NotebookTabs,
    title: 'Personalized Plans',
    description: 'Workout and nutrition plans designed around your goals.',
  },
  {
    icon: UsersRound,
    title: 'Strong Community',
    description: 'Train with people who motivate and inspire you every day.',
  },
]

export default function WhyChoose() {
  return (
    <section id="why-apex" className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FF4D00]/10 blur-[110px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Apex advantage"
          title="WHY CHOOSE APEX"
          subtitle="Everything you need to transform your body with professional coaching and world-class facilities."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="reveal premium-card group rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 p-8 shadow-2xl shadow-black/30 transition duration-500 hover:-translate-y-3 hover:border-[#FF4D00]/70 hover:shadow-[#FF4D00]/10"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF4D00]/25 bg-[#FF4D00]/10 text-[#FF4D00] transition duration-500 group-hover:scale-110 group-hover:bg-[#FF4D00] group-hover:text-white">
                <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-4 leading-7 text-[#BDBDBD]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
