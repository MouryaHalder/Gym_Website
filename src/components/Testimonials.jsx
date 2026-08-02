import { Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import SectionHeader from './SectionHeader.jsx'

const testimonials = [
  {
    name: 'Maya Shah',
    since: 'Member since 2022',
    image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800',
    review: 'Apex feels nothing like a regular gym. The coaches refined my training, nutrition, and confidence in a way that finally stuck.',
  },
  {
    name: 'Arjun Mehta',
    since: 'Member since 2021',
    image: 'https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=800',
    review: 'The atmosphere is elite. Every session feels focused, the equipment is flawless, and the community keeps you accountable.',
  },
  {
    name: 'Nisha Kapoor',
    since: 'Member since 2023',
    image: 'https://images.pexels.com/photos/6456195/pexels-photo-6456195.jpeg?auto=compress&cs=tinysrgb&w=800',
    review: 'I came for strength training and stayed for the people. Apex helped me build discipline without making fitness feel intimidating.',
  },
  {
    name: 'Rohan Verma',
    since: 'Member since 2020',
    image: 'https://images.pexels.com/photos/6388955/pexels-photo-6388955.jpeg?auto=compress&cs=tinysrgb&w=800',
    review: 'Premium coaching, sharp programming, and a space that makes you want to show up. This place changed how I train.',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visibleCards, setVisibleCards] = useState(1)
  const trackItems = [...testimonials, ...testimonials.slice(0, 3)]

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setVisibleCards(3)
      } else if (window.matchMedia('(min-width: 768px)').matches) {
        setVisibleCards(2)
      } else {
        setVisibleCards(1)
      }
    }

    updateVisibleCards()
    window.addEventListener('resize', updateVisibleCards)
    return () => window.removeEventListener('resize', updateVisibleCards)
  }, [])

  useEffect(() => {
    if (paused) return undefined

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length)
    }, 3800)

    return () => window.clearInterval(interval)
  }, [paused])

  return (
    <section id="success-stories" className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="WHAT OUR MEMBERS SAY" />

        <div
          className="reveal mt-16 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${active * (100 / visibleCards)}%)` }}
          >
            {trackItems.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="shrink-0 px-1"
                style={{ flexBasis: `${100 / visibleCards}%` }}
              >
                <article className="mx-2 h-full rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/55">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name} profile`}
                      className="h-16 w-16 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="font-semibold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-[#BDBDBD]">{testimonial.since}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-1 text-[#FFD60A]" aria-label="Five star review">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={18} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-5 leading-8 text-[#D7D7D7]">“{testimonial.review}”</p>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-3" aria-label="Testimonial carousel navigation">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === index ? 'w-9 bg-[#FF4D00]' : 'w-2.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
