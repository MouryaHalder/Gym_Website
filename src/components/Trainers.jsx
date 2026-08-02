import { Facebook, Instagram, Linkedin } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const trainers = [
  {
    name: 'Dipankar Das',
    specialty: 'Strength & Hypertrophy',
    experience: '9 Years Experience',
    image: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&w=900',
    bio: 'Precision-based programming for members who want serious strength and visible progress.',
  },
  {
    name: 'Sophia Roy',
    specialty: 'Functional Training',
    experience: '7 Years Experience',
    image: 'https://images.pexels.com/photos/6456298/pexels-photo-6456298.jpeg?auto=compress&cs=tinysrgb&w=900',
    bio: 'Builds athletic movement, mobility, and conditioning for everyday performance.',
  },
  {
    name: 'Tara Jaiswal',
    specialty: 'CrossFit & Conditioning',
    experience: '8 Years Experience',
    image: 'https://images.pexels.com/photos/6455920/pexels-photo-6455920.jpeg?auto=compress&cs=tinysrgb&w=900',
    bio: 'High-energy coaching with technical standards and scalable intensity.',
  },
  {
    name: 'Rupam Mondal',
    specialty: 'Nutrition & Transformation',
    experience: '6 Years Experience',
    image: 'https://images.pexels.com/photos/6550852/pexels-photo-6550852.jpeg?auto=compress&cs=tinysrgb&w=900',
    bio: 'Combines smart nutrition habits with training plans that fit real life.',
  },
]

const socials = [Instagram, Facebook, Linkedin]

export default function Trainers() {
  return (
    <section id="trainers" className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="MEET THE TEAM" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {trainers.map((trainer, index) => (
            <article
              key={trainer.name}
              className="reveal group overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 transition duration-500 hover:-translate-y-3 hover:border-[#FF4D00]/70"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={`${trainer.name}, ${trainer.specialty} trainer`}
                  className="h-full w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" aria-hidden="true" />
              </div>

              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FF4D00]">{trainer.specialty}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{trainer.name}</h3>
                <p className="mt-2 text-sm text-[#FFD60A]">{trainer.experience}</p>
                <p className="mt-4 leading-7 text-[#BDBDBD]">{trainer.bio}</p>
                <div className="mt-6 flex gap-3">
                  {socials.map((Icon, socialIndex) => (
                    <a
                      key={`${trainer.name}-${socialIndex}`}
                      href="#contact"
                      aria-label={`${trainer.name} social profile`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#BDBDBD] transition hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
