import {
  Apple,
  ArrowRight,
  Bike,
  Calculator,
  Check,
  ChevronDown,
  Dumbbell,
  Flame,
  ShowerHead,
  Smartphone,
  Star,
  UserRoundCheck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import Footer from './Footer.jsx'
import SectionHeader from './SectionHeader.jsx'

const benefits = [
  {
    icon: Dumbbell,
    title: 'Unlimited Gym Access',
    description: 'Train whenever your plan allows.',
  },
  {
    icon: UserRoundCheck,
    title: 'Certified Trainers',
    description: 'Professional guidance throughout your journey.',
  },
  {
    icon: Apple,
    title: 'Nutrition Guidance',
    description: 'Simple nutrition support for your goals.',
  },
  {
    icon: Smartphone,
    title: 'Progress Tracking',
    description: 'Track your fitness improvements over time.',
  },
  {
    icon: ShowerHead,
    title: 'Premium Locker Rooms',
    description: 'Clean and spacious changing facilities.',
  },
  {
    icon: Bike,
    title: 'Free Bike Parking',
    description: 'Convenient parking for every visit.',
  },
]

const plans = [
  {
    name: 'Monthly',
    months: 1,
    price: 1799,
    monthly: 1799,
    hook: 'Flexible • Cancel Anytime',
    benefits: ['Gym Access', 'Locker Room', 'Trainer Guidance', 'Progress Tracking'],
  },
  {
    name: 'Quarterly',
    label: '3 Months',
    months: 3,
    price: 4199,
    monthly: 1399,
    badge: '⭐ Most Popular',
    savings: 1200,
    benefits: ['Gym Access', 'Trainer Guidance', 'Nutrition Guidance', 'Progress Tracking'],
  },
  {
    name: 'Half-Yearly',
    label: '6 Months',
    months: 6,
    price: 7499,
    monthly: 1249,
    badge: 'Great Value',
    savings: 3300,
    benefits: ['Everything Included'],
  },
  {
    name: 'Yearly',
    label: '12 Months',
    months: 12,
    price: 11999,
    monthly: 999,
    badge: '🔥 BEST VALUE',
    savings: 9500,
    highlighted: true,
    benefits: [
      'Unlimited Gym Access',
      'Trainer Guidance',
      'Nutrition Guidance',
      'Progress Tracking',
      'Locker Rooms',
      'Free Parking',
    ],
  },
]

const stats = [
  { value: 5000, suffix: '+', label: 'Happy Members' },
  { value: 12, suffix: '+', label: 'Certified Trainers' },
  { value: 98, suffix: '%', label: 'Member Satisfaction' },
  { value: 8, suffix: '+', label: 'Years of Excellence' },
]

const comparisonRows = [
  ['Gym Access', '✔', '✔', '✔', '✔'],
  ['Certified Trainers', '✔', '✔', '✔', '✔'],
  ['Nutrition Guidance', '✔', '✔', '✔', '✔'],
  ['Progress Tracking', '✔', '✔', '✔', '✔'],
  ['Locker Rooms', '✔', '✔', '✔', '✔'],
  ['Bike Parking', '✔', '✔', '✔', '✔'],
  ['Effective Monthly Cost', '₹1,799', '₹1,399', '₹1,249', '₹999'],
  ['Maximum Savings', '—', '₹1,200', '₹3,300', '₹9,500'],
]

const faqs = [
  ['Can I cancel anytime?', 'Yes. Monthly members can cancel anytime before the next billing cycle.'],
  ['Is there a joining fee?', 'No. Apex memberships currently have no joining fee.'],
  ['Do you have female trainers?', 'Yes. Our coaching team includes female trainers across strength, cardio, and transformation programs.'],
  ['Is bike parking available?', 'Yes. Free bike parking is available for every visit.'],
  ['Can beginners join?', 'Absolutely. Beginners receive guidance on technique, equipment, and safe progression.'],
  ['What are the gym timings?', 'Monday – Saturday. Morning: 5:00 AM – 1:00 PM. Evening: 4:00 PM – 10:00 PM.'],
  ['Can I freeze my membership?', 'Yes. Membership freezes are available based on your plan and notice period.'],
  ['Do you offer family discounts?', 'Yes. Receive 10% off on family memberships.'],
  ['Can I upgrade my membership later?', 'Yes. You can upgrade your membership anytime and adjust toward a longer plan.'],
  ['Do you offer a free trial?', 'Yes. Book a free trial and experience Apex before joining.'],
]

function formatRupees(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function CountUp({ value, suffix }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1300
    const start = performance.now()
    let frame

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <>
      {count}
      {suffix}
    </>
  )
}

function MembershipHero() {
  return (
    <section className="relative flex min-h-[62vh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-6 lg:px-8">
      <img
        src="https://images.pexels.com/photos/1552108/pexels-photo-1552108.jpeg?auto=compress&cs=tinysrgb&w=1800"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent" aria-hidden="true" />

      <div className="reveal relative z-10 mx-auto max-w-7xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.4em] text-[#FFD60A]">Apex Fitness Membership</p>
        <h1 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
          Membership Plans
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-[#D7D7D7]">
          Choose the membership that fits your lifestyle and begin your transformation today.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {['No Joining Fee', 'Certified Trainers', 'Cancel Anytime'].map((item) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-xl">
              <Check size={16} className="text-[#FF4D00]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#plans" className="inline-flex items-center justify-center rounded-full bg-[#FF4D00] px-8 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-2xl shadow-[#FF4D00]/25 transition hover:-translate-y-1 hover:bg-[#ff641f]">
            View Membership Plans
          </a>
          <a href="#trial" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:-translate-y-1 hover:border-white/35 hover:bg-white/10">
            Book Free Trial
          </a>
        </div>
      </div>
    </section>
  )
}

function MembershipBenefits() {
  return (
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Every Membership Includes"
          subtitle="Everything you need to become stronger, healthier, and more confident."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="reveal group rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 p-8 transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60 hover:shadow-2xl hover:shadow-[#FF4D00]/10"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF4D00]/10 text-[#FF4D00] transition duration-500 group-hover:-translate-y-1 group-hover:bg-[#FF4D00] group-hover:text-white">
                <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-[#BDBDBD]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function MembershipPlans() {
  return (
    <section id="plans" className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FF4D00]/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Choose Your Plan"
          subtitle="Flexible options built around your commitment, lifestyle, and transformation goals."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-4">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`reveal relative flex flex-col rounded-[2rem] border p-7 transition duration-500 hover:-translate-y-3 ${
                plan.highlighted
                  ? 'border-[#FF4D00] bg-[#1A1A1A] shadow-[0_0_60px_rgba(255,77,0,0.22)] lg:-mt-8 lg:min-h-[610px]'
                  : 'border-white/10 bg-white/[0.045] hover:border-[#FF4D00]/60'
              }`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              {plan.badge && (
                <span className={`mb-6 self-start rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                  plan.highlighted ? 'bg-[#FF4D00] text-white' : 'bg-[#FFD60A]/10 text-[#FFD60A]'
                }`}>
                  {plan.badge}
                </span>
              )}
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#BDBDBD]">{plan.label || '1 Month'}</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-7 font-heading text-6xl leading-none tracking-wide text-white">{formatRupees(plan.price)}</p>
              <p className="mt-3 text-[#BDBDBD]">{formatRupees(plan.monthly)} / month</p>
              <p className="mt-5 min-h-7 text-sm font-semibold text-[#FFD60A]">
                {plan.savings ? `Save ${formatRupees(plan.savings)}` : plan.hook}
              </p>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-[#EDEDED]">
                    <Check size={18} className="mt-1 shrink-0 text-[#FF4D00]" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <a
                href="#trial"
                className={`mt-9 inline-flex items-center justify-center rounded-full px-7 py-4 font-bold uppercase tracking-[0.16em] transition ${
                  plan.highlighted
                    ? 'bg-[#FF4D00] text-white shadow-2xl shadow-[#FF4D00]/30 hover:-translate-y-1 hover:bg-[#ff641f]'
                    : 'border border-white/10 text-white hover:-translate-y-1 hover:border-[#FF4D00] hover:bg-[#FF4D00]'
                }`}
              >
                Join Now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function MemberTrust() {
  return (
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Why Members Choose Apex"
          subtitle="Join a trusted fitness community built on coaching, accountability, and results."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label }, index) => (
            <div
              key={label}
              className="reveal rounded-[2rem] border border-white/10 bg-[#1A1A1A]/70 p-8 text-center"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <p className="font-heading text-6xl leading-none tracking-wide text-white sm:text-7xl">
                <CountUp value={value} suffix={suffix} />
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#BDBDBD]">{label}</p>
            </div>
          ))}
        </div>

        <div className="reveal mx-auto mt-10 max-w-lg rounded-[2rem] border border-[#FFD60A]/25 bg-white/[0.045] p-8 text-center backdrop-blur-xl">
          <div className="flex justify-center gap-1 text-[#FFD60A]" aria-label="Five star Google rating">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={23} fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-5 text-3xl font-semibold text-white">4.9 / 5</p>
          <p className="mt-2 text-[#BDBDBD]">Based on 1,200+ Google Reviews</p>
        </div>
      </div>
    </section>
  )
}

function MembershipComparison() {
  return (
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Membership Comparison"
          subtitle="A clean look at what each plan gives you."
        />

        <div className="reveal mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]/75">
          <div className="overflow-x-auto">
            <table className="min-w-[860px] w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04]">
                  {['Feature', 'Monthly', 'Quarterly', 'Half-Yearly', 'Yearly'].map((heading) => (
                    <th key={heading} className="px-6 py-5 text-sm font-bold uppercase tracking-[0.18em] text-white">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-b border-white/10 last:border-b-0">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-6 py-5 ${index === 0 ? 'font-semibold text-white' : 'text-[#BDBDBD]'}`}>
                        <span className={cell === '✔' ? 'text-[#FF4D00]' : ''}>{cell}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

function SavingsCalculator() {
  const [months, setMonths] = useState(12)

  const selected = useMemo(() => plans.find((plan) => plan.months === months) || plans[0], [months])
  const currentCost = months * plans[0].monthly
  const savings = Math.max(currentCost - selected.price, 0)

  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#FFD60A]/10 blur-[130px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Find Your Best Plan"
          subtitle="See how much you can save based on your fitness commitment."
        />

        <div className="reveal mt-16 grid gap-8 rounded-[2.5rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl lg:grid-cols-[1fr_0.8fr] lg:p-10">
          <div>
            <div className="flex items-center gap-3 text-[#FFD60A]">
              <Calculator size={26} aria-hidden="true" />
              <p className="font-semibold uppercase tracking-[0.22em]">Savings Calculator</p>
            </div>
            <label htmlFor="duration" className="mt-8 block text-2xl font-semibold text-white">
              How long are you planning to train?
            </label>
            <input
              id="duration"
              type="range"
              min="0"
              max="3"
              step="1"
              value={[1, 3, 6, 12].indexOf(months)}
              onChange={(event) => setMonths([1, 3, 6, 12][Number(event.target.value)])}
              className="mt-8 w-full accent-[#FF4D00]"
            />
            <div className="mt-5 grid grid-cols-4 text-center text-sm text-[#BDBDBD]">
              {[1, 3, 6, 12].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMonths(item)}
                  className={`rounded-full px-2 py-2 transition ${months === item ? 'bg-[#FF4D00] text-white' : 'hover:text-white'}`}
                >
                  {item} {item === 1 ? 'Month' : 'Months'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#FF4D00]/40 bg-[#1A1A1A] p-7 shadow-2xl shadow-[#FF4D00]/10">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FF4D00]">Recommended Plan</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">{selected.name}</h3>
            <div className="mt-8 grid gap-4">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-[#BDBDBD]">Current Cost</span>
                <span className="font-semibold text-white">{formatRupees(currentCost)}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-[#BDBDBD]">Monthly Average</span>
                <span className="font-semibold text-white">{formatRupees(selected.monthly)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#BDBDBD]">Total Savings</span>
                <span className="font-semibold text-[#FFD60A]">{formatRupees(savings)}</span>
              </div>
            </div>
            <p className="mt-7 rounded-2xl bg-[#FF4D00]/10 p-4 leading-7 text-[#D7D7D7]">
              {selected.highlighted
                ? 'Yearly gives you the strongest value and the longest runway to transform.'
                : 'Commit a little longer to unlock a lower monthly average and better savings.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-4xl">
        <SectionHeader title="Frequently Asked Questions" />
        <div className="reveal mt-14 divide-y divide-white/10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]/75">
          {faqs.map(([question, answer], index) => (
            <div key={question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-lg font-semibold text-white transition hover:bg-white/[0.03]"
                aria-expanded={open === index}
              >
                {question}
                <ChevronDown className={`shrink-0 text-[#FF4D00] transition ${open === index ? 'rotate-180' : ''}`} size={22} aria-hidden="true" />
              </button>
              <div className={`grid transition-all duration-300 ${open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 leading-8 text-[#BDBDBD]">{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalMembershipCTA() {
  return (
    <section id="trial" className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="reveal relative mx-auto overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-24 text-center sm:px-10 lg:max-w-7xl">
        <img
          src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,77,0,0.26),transparent_48%)]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.38em] text-[#FFD60A]">One decision away</p>
          <h2 className="font-heading text-6xl leading-none tracking-wide text-white sm:text-7xl lg:text-8xl">READY TO START?</h2>
          <p className="mt-6 text-2xl font-semibold text-white">The strongest version of yourself is one decision away.</p>
          <p className="mt-4 text-lg leading-8 text-[#D7D7D7]">Join hundreds of members building stronger, healthier lives every day.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#plans" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#FF4D00] px-9 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_48px_rgba(255,77,0,0.42)] transition hover:-translate-y-1 hover:bg-[#ff641f]">
              Join Now
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a href="tel:+919876543210" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-9 py-4 font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">
              Book Free Trial
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function MembershipPage() {
  return (
    <>
      <MembershipHero />
      <MembershipBenefits />
      <MembershipPlans />
      <MemberTrust />
      <MembershipComparison />
      <SavingsCalculator />
      <FAQ />
      <FinalMembershipCTA />
      <Footer />

      <a
        href="#plans"
        className="fixed bottom-5 left-5 right-5 z-40 flex items-center justify-center gap-2 rounded-full bg-[#FF4D00] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_35px_rgba(255,77,0,0.4)] sm:hidden"
      >
        <Flame size={18} aria-hidden="true" />
        Join Now
      </a>
    </>
  )
}
