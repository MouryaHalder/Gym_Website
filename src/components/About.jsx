import { Award, Check, Target, UsersRound } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const achievements = [
  '5000+ Members',
  '12 Certified Trainers',
  'Premium Equipment',
  'Personal Coaching',
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#FF4D00]/10 blur-[130px]" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
        <div className="reveal reveal-left relative">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#FF4D00]/25 via-transparent to-[#FFD60A]/10 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#1A1A1A]">
            <img
              src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Athlete training inside Apex premium gym"
              className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[560px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden="true" />
          </div>
        </div>

        <div className="reveal reveal-right">
          <SectionHeader align="left" title="ABOUT APEX" />
          <p className="mt-8 text-lg leading-9 text-[#BDBDBD]">
            Apex is built for people who want more than access to equipment. We combine elite coaching,
            cinematic training spaces, intelligent programming, and a high-accountability community to help
            members build strength that carries into every part of life.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <Target className="mb-5 text-[#FF4D00]" size={28} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Mission</h3>
              <p className="mt-3 leading-7 text-[#BDBDBD]">Make world-class fitness personal, focused, and sustainable.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <Award className="mb-5 text-[#FFD60A]" size={28} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Standard</h3>
              <p className="mt-3 leading-7 text-[#BDBDBD]">A training experience with detail, discipline, and measurable progress.</p>
            </div>
          </div>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2" aria-label="Apex achievements">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex items-center gap-3 text-[#EDEDED]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF4D00]/15 text-[#FF4D00]">
                  <Check size={16} aria-hidden="true" />
                </span>
                {achievement}
              </li>
            ))}
          </ul>

          <a
            href="#trainers"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-8 py-4 font-semibold text-white shadow-2xl shadow-[#FF4D00]/25 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#ff641f]"
          >
            Meet Our Trainers
            <UsersRound size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
