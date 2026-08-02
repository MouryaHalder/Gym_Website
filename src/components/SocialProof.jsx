import { Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import SectionHeader from './SectionHeader.jsx'

const stats = [
  { value: 5000, suffix: '+', label: 'Happy Members' },
  { value: 12, suffix: '+', label: 'Professional Trainers' },
  { value: 98, suffix: '%', label: 'Member Satisfaction' },
  { value: 8, suffix: '+', label: 'Years Experience' },
]

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const animate = () => {
      const duration = 1400
      const start = performance.now()

      const tick = (time) => {
        const progress = Math.min((time - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.floor(eased * value))
        if (progress < 1) requestAnimationFrame(tick)
      }

      requestAnimationFrame(tick)
    }

    if (!('IntersectionObserver' in window)) {
      animate()
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function SocialProof() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="TRUSTED BY THOUSANDS" />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label }, index) => (
            <div
              key={label}
              className="reveal rounded-[2rem] border border-white/10 bg-[#1A1A1A]/65 p-8 text-center backdrop-blur-xl"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <p className="font-heading text-6xl leading-none tracking-wide text-white sm:text-7xl">
                <Counter value={value} suffix={suffix} />
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#BDBDBD]">{label}</p>
            </div>
          ))}
        </div>

        <div className="reveal mx-auto mt-10 max-w-md rounded-[2rem] border border-[#FFD60A]/25 bg-white/[0.045] p-8 text-center shadow-2xl shadow-[#FFD60A]/5 backdrop-blur-xl">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-bold text-[#0A0A0A]">
            G
          </div>
          <div className="flex justify-center gap-1 text-[#FFD60A]" aria-label="Five star rating">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={22} fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-4 text-3xl font-semibold text-white">4.9 / 5</p>
          <p className="mt-2 text-[#BDBDBD]">Based on 1200+ Reviews</p>
        </div>
      </div>
    </section>
  )
}
