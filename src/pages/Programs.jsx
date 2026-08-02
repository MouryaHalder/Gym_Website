import {
  Activity,
  ArrowRight,
  CalendarDays,
  Check,
  Dumbbell,
  Flame,
  HeartPulse,
  Laptop,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  UsersRound,
} from 'lucide-react'
import Footer from '../components/Footer.jsx'
import SectionHeader from '../components/SectionHeader.jsx'

const programIcons = [
  { icon: Dumbbell, label: 'Strength' },
  { icon: Flame, label: 'Fat Loss' },
  { icon: HeartPulse, label: 'Cardio' },
  { icon: Sparkles, label: "Women's Fitness" },
  { icon: ShieldCheck, label: 'Senior Fitness' },
  { icon: Laptop, label: 'Online Coaching' },
]

const featuredPrograms = [
  {
    name: 'Strength Training',
    image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Progressive strength systems for muscle, power, and performance.',
  },
  {
    name: 'Weight Loss',
    image: 'https://images.pexels.com/photos/6456213/pexels-photo-6456213.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Fat-loss coaching built around sustainable workouts and nutrition.',
  },
  {
    name: 'CrossFit',
    image: 'https://images.pexels.com/photos/28061/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1000',
    description: 'High-intensity functional training for endurance and grit.',
  },
  {
    name: 'Cardio Conditioning',
    image: 'https://images.pexels.com/photos/3766211/pexels-photo-3766211.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Heart-focused sessions that improve stamina and athletic capacity.',
  },
  {
    name: "Women's Fitness",
    image: 'https://images.pexels.com/photos/6456219/pexels-photo-6456219.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Confident, supportive coaching for strength, tone, and flexibility.',
  },
  {
    name: 'Senior Fitness',
    image: 'https://images.pexels.com/photos/7991661/pexels-photo-7991661.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Safe training for mobility, joints, balance, and daily strength.',
  },
  {
    name: 'Online Coaching',
    image: 'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=1000',
    description: 'Personalized Apex coaching from anywhere with expert check-ins.',
  },
]

const explorePrograms = [
  {
    icon: Dumbbell,
    name: 'Strength Training',
    image: 'https://images.pexels.com/photos/3837781/pexels-photo-3837781.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For people who want to',
    points: ['Build Muscle', 'Increase Strength', 'Improve Performance'],
    difficulty: 'Intermediate',
    duration: '60 min',
  },
  {
    icon: Flame,
    name: 'Weight Loss',
    image: 'https://images.pexels.com/photos/6551136/pexels-photo-6551136.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For people who want to',
    points: ['Burn Fat', 'Increase Stamina', 'Improve Health'],
    difficulty: 'All Levels',
    duration: '50 min',
  },
  {
    icon: Sparkles,
    name: "Women's Fitness",
    image: 'https://images.pexels.com/photos/6456147/pexels-photo-6456147.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For people who want to',
    points: ['Fat Loss', 'Strength', 'Flexibility', 'Confidence'],
    difficulty: 'All Levels',
    duration: '45 min',
  },
  {
    icon: ShieldCheck,
    name: 'Senior Fitness',
    image: 'https://images.pexels.com/photos/7991671/pexels-photo-7991671.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For seniors over 60',
    points: ['Mobility', 'Joint Health', 'Functional Strength'],
    difficulty: 'Beginner',
    duration: '35 min',
  },
  {
    icon: Trophy,
    name: 'CrossFit',
    image: 'https://images.pexels.com/photos/703014/pexels-photo-703014.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For athletes who want',
    points: ['High Intensity', 'Functional Strength', 'Endurance'],
    difficulty: 'Advanced',
    duration: '55 min',
  },
  {
    icon: HeartPulse,
    name: 'Cardio Conditioning',
    image: 'https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg?auto=compress&cs=tinysrgb&w=1100',
    audience: 'For people who want',
    points: ['Better Heart Health', 'Improve Endurance', 'Burn Calories'],
    difficulty: 'All Levels',
    duration: '40 min',
  },
]

const trainingSteps = [
  'Consultation',
  'Customized Workout Plan',
  'Customized Diet Chart',
  'Progress Tracking & Regular Assessments',
]

const schedule = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const whyTrain = [
  { icon: Activity, title: 'Science-Based Training' },
  { icon: ShieldCheck, title: 'Certified Coaches' },
  { icon: Target, title: 'Customized Programs' },
  { icon: HeartPulse, title: 'Nutrition Support' },
  { icon: CalendarDays, title: 'Progress Tracking' },
  { icon: UsersRound, title: 'Supportive Community' },
]

const stories = [
  {
    name: 'Rahul',
    program: 'Weight Loss',
    result: 'Lost 18 kg',
    time: '6 Months',
    before: 'https://images.pexels.com/photos/6550824/pexels-photo-6550824.jpeg?auto=compress&cs=tinysrgb&w=700',
    after: 'https://images.pexels.com/photos/6550874/pexels-photo-6550874.jpeg?auto=compress&cs=tinysrgb&w=700',
    story: 'Rahul rebuilt his routine with smart training, nutrition guidance, and weekly accountability.',
  },
  {
    name: 'Ananya',
    program: "Women's Fitness",
    result: 'Built Strength',
    time: '4 Months',
    before: 'https://images.pexels.com/photos/6456216/pexels-photo-6456216.jpeg?auto=compress&cs=tinysrgb&w=700',
    after: 'https://images.pexels.com/photos/6456144/pexels-photo-6456144.jpeg?auto=compress&cs=tinysrgb&w=700',
    story: 'Ananya gained confidence through progressive strength training and mobility work.',
  },
  {
    name: 'Vikram',
    program: 'Strength Training',
    result: 'Gained 7 kg Muscle',
    time: '8 Months',
    before: 'https://images.pexels.com/photos/6551144/pexels-photo-6551144.jpeg?auto=compress&cs=tinysrgb&w=700',
    after: 'https://images.pexels.com/photos/6551138/pexels-photo-6551138.jpeg?auto=compress&cs=tinysrgb&w=700',
    story: 'Vikram followed a focused strength plan with technique coaching and measured overload.',
  },
]

function HeroPrograms() {
  return (
    /* ==========================================================
       HERO BANNER
       Background image/video can be replaced from /assets
    ========================================================== */
    <section className="relative flex min-h-[60vh] items-center overflow-hidden px-5 pb-16 pt-32 sm:px-6 lg:px-8">
      <img
        src="https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=1800"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" aria-hidden="true" />

      <div className="reveal relative z-10 mx-auto max-w-7xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.4em] text-[#FFD60A]">Train with purpose</p>
        <h1 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">OUR PROGRAMS</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-[#D7D7D7]">
          Discover professionally designed fitness programs tailored to every goal, every body, and every stage of your fitness journey.
        </p>
        <blockquote className="mt-7 border-l-2 border-[#FF4D00] pl-5 text-xl italic text-white">
          Believe in yourself, and you will be unstoppable.
        </blockquote>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#visit" className="inline-flex items-center justify-center rounded-full bg-[#FF4D00] px-8 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-2xl shadow-[#FF4D00]/25 transition hover:-translate-y-1 hover:bg-[#ff641f]">
            Book a Free Trial
          </a>
          <a href="tel:+919876543210" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
            Call Now
          </a>
        </div>
        <div className="mt-12 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {programIcons.map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-xl">
              <Icon className="mx-auto text-[#FF4D00]" size={24} aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-white">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedPrograms() {
  return (
    /* ==========================================================
       FEATURED PROGRAMS
       Duplicate cards in featuredPrograms to add more programs
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="FEATURED PROGRAMS" subtitle="Find the perfect fitness program designed to help you reach your personal goals." />
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredPrograms.map((program, index) => (
            <article key={program.name} className="reveal group overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 transition duration-500 hover:-translate-y-3 hover:border-[#FF4D00]/65 hover:shadow-2xl hover:shadow-[#FF4D00]/10" style={{ transitionDelay: `${index * 55}ms` }}>
              <div className="h-72 overflow-hidden">
                <img src={program.image} alt={`${program.name} program`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-semibold text-white">{program.name}</h3>
                <p className="mt-3 leading-7 text-[#BDBDBD]">{program.description}</p>
                <a href="#explore-programs" className="mt-6 inline-flex items-center gap-2 font-bold text-[#FF4D00] transition hover:gap-4">
                  Learn More <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExplorePrograms() {
  return (
    /* ==========================================================
       EXPLORE OUR PROGRAMS
       Add, remove, or edit detailed program cards here
    ========================================================== */
    <section id="explore-programs" className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FF4D00]/10 blur-[140px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Explore Our Programs" />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {explorePrograms.map(({ icon: Icon, name, image, audience, points, difficulty, duration }, index) => (
            <article key={name} className="reveal group grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60 md:grid-cols-[0.95fr_1.05fr]" style={{ transitionDelay: `${index * 55}ms` }}>
              <div className="min-h-72 overflow-hidden">
                <img src={image} alt={`${name} training`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-7">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF4D00]/10 text-[#FF4D00]">
                  <Icon size={27} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{name}</h3>
                <p className="mt-3 text-[#BDBDBD]">{audience}</p>
                <ul className="mt-5 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-[#EDEDED]">
                      <Check size={17} className="text-[#FF4D00]" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full bg-[#FFD60A]/10 px-4 py-2 text-sm font-semibold text-[#FFD60A]">{difficulty}</span>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">{duration}</span>
                </div>
                <a href="#visit" className="mt-7 inline-flex rounded-full bg-[#FF4D00] px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff641f]">
                  Book Free Trial
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PersonalTraining() {
  return (
    /* ==========================================================
       PERSONAL TRAINING
       Edit timeline steps in trainingSteps
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="PERSONAL TRAINING" subtitle="Achieve your goals faster with one-on-one coaching from certified fitness professionals." />
        <div className="reveal mt-16 rounded-[2.5rem] border border-white/10 bg-[#1A1A1A]/75 p-6 sm:p-10">
          <div className="space-y-6">
            {trainingSteps.map((step, index) => (
              <div key={step} className="relative flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF4D00] font-bold text-white">{index + 1}</span>
                  {index < trainingSteps.length - 1 && <span className="h-12 w-px bg-white/15" aria-hidden="true" />}
                </div>
                <div className="pb-8">
                  <h3 className="text-2xl font-semibold text-white">{step}</h3>
                  <p className="mt-2 text-[#BDBDBD]">Premium coaching built around your body, schedule, and measurable progress.</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#visit" className="mt-4 inline-flex rounded-full bg-[#FF4D00] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff641f]">
            Book Personal Training
          </a>
        </div>
      </div>
    </section>
  )
}

function WeeklySchedule() {
  return (
    /* ==========================================================
       WEEKLY CLASS SCHEDULE
       Update class timings here
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Weekly Class Schedule" subtitle="Train at your convenience." />
        <div className="reveal mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80">
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full text-left">
              <thead className="sticky top-0 bg-[#111]">
                <tr>
                  {['Day', 'Morning', 'Evening'].map((item) => (
                    <th key={item} className="px-7 py-5 text-sm font-bold uppercase tracking-[0.2em] text-white">{item}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {schedule.map((day) => (
                  <tr key={day} className="border-t border-white/10 transition hover:bg-white/[0.035]">
                    <td className="px-7 py-5 font-semibold text-white">{day}</td>
                    <td className="px-7 py-5 text-[#BDBDBD]">{day === 'Sunday' ? 'Closed' : '5:00 AM – 1:00 PM'}</td>
                    <td className="px-7 py-5 text-[#BDBDBD]">{day === 'Sunday' ? 'Closed' : '4:00 PM – 10:00 PM'}</td>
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

function OnlineCoaching() {
  return (
    /* ==========================================================
       ONLINE COACHING & CONSULTATION
       CTA navigates to /online-consultation
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="reveal mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
        <div className="overflow-hidden rounded-[2rem]">
          <img src="https://images.pexels.com/photos/4498157/pexels-photo-4498157.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Online coaching consultation" className="h-[420px] w-full object-cover" loading="lazy" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#FFD60A]">Train anywhere</p>
          <h2 className="mt-4 font-heading text-5xl leading-none tracking-wide text-white sm:text-6xl">Online Coaching & Consultation</h2>
          <p className="mt-6 text-lg leading-9 text-[#BDBDBD]">
            Train with Apex Fitness from anywhere. Receive professional fitness guidance, customized workout plans, nutrition coaching, and personalized consultations online.
          </p>
          <a href="/online-consultation" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-8 py-4 font-bold uppercase tracking-[0.15em] text-white transition hover:-translate-y-1 hover:bg-[#ff641f]">
            Request Online Consultation <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function WhyTrain() {
  return (
    /* ==========================================================
       WHY TRAIN WITH APEX
       Feature cards can be edited in whyTrain
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Why Train With Apex" />
        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyTrain.map(({ icon: Icon, title }, index) => (
            <article key={title} className="reveal group rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 p-8 transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60 hover:shadow-2xl hover:shadow-[#FF4D00]/10" style={{ transitionDelay: `${index * 55}ms` }}>
              <Icon className="mb-7 text-[#FF4D00] transition group-hover:scale-110" size={34} aria-hidden="true" />
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-[#BDBDBD]">Built with expert coaching, smart structure, and the kind of support that keeps you consistent.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SuccessStories() {
  return (
    /* ==========================================================
       SUCCESS STORIES
       Replace before/after imagery with real client assets later
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Real People. Real Transformations." subtitle="See how dedication, consistency, and expert guidance changed lives." />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {stories.map((story, index) => (
            <article key={story.name} className="reveal group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#FF4D00]/60" style={{ transitionDelay: `${index * 70}ms` }}>
              <div className="grid grid-cols-2">
                {[story.before, story.after].map((image, imageIndex) => (
                  <div key={image} className="relative h-64 overflow-hidden">
                    <img src={image} alt={`${story.name} ${imageIndex === 0 ? 'before' : 'after'} transformation`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">{imageIndex === 0 ? 'Before' : 'After'}</span>
                  </div>
                ))}
              </div>
              <div className="p-7">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#FF4D00]">{story.program}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{story.name}</h3>
                <p className="mt-2 text-[#FFD60A]">{story.result} • {story.time}</p>
                <p className="mt-4 leading-7 text-[#BDBDBD]">{story.story}</p>
                <button type="button" className="mt-6 font-bold text-white transition hover:text-[#FF4D00]">Read Story</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function VisitGym() {
  return (
    /* ==========================================================
       VISIT OUR GYM
       Replace address/landmark placeholder when final details arrive
    ========================================================== */
    <section id="visit" className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Visit Our Gym" />
        <div className="reveal mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1A]">
            <iframe
              title="Apex Fitness map location"
              src="https://www.google.com/maps?q=SAS%20FITNESS%2022.6081137,88.4209992&output=embed"
              className="h-[460px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[#1A1A1A]/80 p-8">
            <MapPin className="text-[#FF4D00]" size={34} aria-hidden="true" />
            <h3 className="mt-5 text-3xl font-semibold text-white">Apex Fitness</h3>
            <p className="mt-4 leading-8 text-[#BDBDBD]">SAS FITNESS location, Kolkata, West Bengal.</p>
            <p className="mt-6 font-semibold text-white">Opening Hours</p>
            <p className="mt-2 text-[#BDBDBD]">Monday – Saturday</p>
            <p className="text-[#BDBDBD]">Morning: 5:00 AM – 1:00 PM</p>
            <p className="text-[#BDBDBD]">Evening: 4:00 PM – 10:00 PM</p>
            <p className="mt-6 text-[#BDBDBD]">
              Nearby Landmark: Replace this placeholder with the nearest landmark later.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="tel:+919876543210" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4D00] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff641f]">
                <Phone size={18} aria-hidden="true" /> Call Now
              </a>
              <a href="https://www.google.com/maps/place/SAS+FITNESS/@22.6080325,88.4184838,17z/data=!4m14!1m7!3m6!1s0x3a0275f4ccec75fd:0x94a857de245782e9!2sSAS+FITNESS!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64!3m5!1s0x3a0275f4ccec75fd:0x94a857de245782e9!8m2!3d22.6081137!4d88.4209992!16s%2Fg%2F11c1vkfz64" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:border-[#FF4D00]">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProgramsCTA() {
  return (
    /* ==========================================================
       PREMIUM CTA
       Replace cinematic background image as needed
    ========================================================== */
    <section className="px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
      <div className="reveal relative mx-auto overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-24 text-center sm:px-10 lg:max-w-7xl">
        <img src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" loading="lazy" />
        <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
        <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#FF4D00]/25 blur-[90px]" aria-hidden="true" />
        <div className="absolute -right-20 bottom-10 h-56 w-56 rounded-full bg-[#FFD60A]/15 blur-[90px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h2 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">READY TO TRANSFORM YOUR LIFE?</h2>
          <p className="mt-7 text-2xl font-semibold text-white">The strongest version of yourself is one decision away.</p>
          <p className="mt-4 text-lg leading-8 text-[#D7D7D7]">Join Apex Fitness today and start building a healthier, stronger future.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#visit" className="rounded-full bg-[#FF4D00] px-9 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_48px_rgba(255,77,0,0.42)] transition hover:-translate-y-1 hover:bg-[#ff641f]">Book a Free Trial</a>
            <a href="tel:+919876543210" className="rounded-full border border-white/15 bg-white/10 px-9 py-4 font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15">Call Now</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Programs() {
  return (
    <>
      <HeroPrograms />
      <FeaturedPrograms />
      <ExplorePrograms />
      <PersonalTraining />
      <WeeklySchedule />
      <OnlineCoaching />
      <WhyTrain />
      <SuccessStories />
      <VisitGym />
      <ProgramsCTA />
      <Footer />
    </>
  )
}
