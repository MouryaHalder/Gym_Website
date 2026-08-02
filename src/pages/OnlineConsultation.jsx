import { Check, Send } from 'lucide-react'
import Footer from '../components/Footer.jsx'

const serviceTypes = [
  'Online Training',
  'Online Consultancy',
  'Nutrition Guidance',
  'Personalized Workout Plan',
  'Others',
]

const fitnessGoals = [
  'Weight Loss',
  'Muscle Gain',
  'General Fitness',
  'Strength Training',
  'Endurance',
  'Rehabilitation',
  'Others',
]

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-white">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#FF4D00] focus:bg-white/[0.08] focus:ring-4 focus:ring-[#FF4D00]/10'

const selectClass = `${inputClass} consultation-select cursor-pointer`

export default function OnlineConsultation() {
  return (
    <>
      {/* ==========================================================
         ONLINE CONSULTATION HERO
         Replace background image from /assets when available
      ========================================================== */}
      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-6 lg:px-8">
        <img
          src="https://images.pexels.com/photos/4498577/pexels-photo-4498577.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/76" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent" aria-hidden="true" />

        <div className="reveal relative z-10 mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.38em] text-[#FFD60A]">Apex remote coaching</p>
          <h1 className="font-heading text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
            ONLINE FITNESS CONSULTATION
          </h1>
          <p className="mt-7 max-w-3xl text-xl font-semibold text-white">Need expert guidance on fitness and nutrition?</p>
          <p className="mt-5 max-w-4xl text-lg leading-9 text-[#D7D7D7]">
            Our online consultancy services offer customized workout plans, dietary advice, fitness strategies, and professional counseling based on your individual goals and lifestyle.
          </p>
          <p className="mt-4 max-w-4xl text-lg leading-9 text-[#D7D7D7]">
            Whether you want to lose weight, build muscle, or enhance overall health, our professionals provide personalized recommendations and motivational support to help you achieve sustainable results.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#FF4D00]/25 bg-[#FF4D00]/10 px-5 py-4 text-white backdrop-blur-xl">
            <Check className="text-[#FF4D00]" size={20} aria-hidden="true" />
            We'll contact you within 24 hours.
          </div>
        </div>
      </section>

      {/* ==========================================================
         ONLINE CONSULTATION FORM
         Frontend only. Connect backend/API later.
      ========================================================== */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-[120px]">
        <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FF4D00]/10 blur-[130px]" aria-hidden="true" />
        <div className="mx-auto max-w-5xl">
          <div className="reveal text-center">
            <span className="mx-auto mb-5 block h-1 w-14 rounded-full bg-[#FF4D00]" aria-hidden="true" />
            <h2 className="font-heading text-5xl leading-none tracking-wide text-white sm:text-6xl lg:text-7xl">
              Consult Us For The Best Result
            </h2>
          </div>

          <form className="reveal mt-14 rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="First Name">
                <input className={inputClass} type="text" name="firstName" placeholder="Enter first name" required />
              </Field>
              <Field label="Last Name">
                <input className={inputClass} type="text" name="lastName" placeholder="Enter last name" required />
              </Field>
              <Field label="Email">
                <input className={inputClass} type="email" name="email" placeholder="you@example.com" required />
              </Field>
              <Field label="Phone Number">
                <input className={inputClass} type="tel" name="phone" placeholder="+91 98765 43210" required />
              </Field>
              <Field label="Age">
                <input className={inputClass} type="number" name="age" min="12" max="100" placeholder="Your age" required />
              </Field>
              <Field label="Gender">
                <select className={selectClass} name="gender" defaultValue="" required>
                  <option value="" disabled>Select gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Prefer not to say</option>
                </select>
              </Field>
              <Field label="Select Service Type">
                <select className={selectClass} name="serviceType" defaultValue="" required>
                  <option value="" disabled>Select service</option>
                  {serviceTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="Primary Fitness Goal">
                <select className={selectClass} name="fitnessGoal" defaultValue="" required>
                  <option value="" disabled>Select goal</option>
                  {fitnessGoals.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="Preferred Consultation Mode">
                <select className={selectClass} name="mode" defaultValue="" required>
                  <option value="" disabled>Select mode</option>
                  <option>Video Call</option>
                  <option>Phone Call</option>
                </select>
              </Field>
              <Field label="Preferred Time">
                <select className={selectClass} name="preferredTime" defaultValue="" required>
                  <option value="" disabled>Select time</option>
                  <option>Morning</option>
                  <option>Evening</option>
                </select>
              </Field>
            </div>

            <div className="mt-6 grid gap-6">
              <Field label="Fitness Goals">
                <textarea className={`${inputClass} min-h-36 resize-y`} name="fitnessGoals" placeholder="Briefly describe your fitness goals and requirements." required />
              </Field>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-white">Medical Conditions</legend>
                <div className="flex flex-wrap gap-4">
                  {['Yes', 'No'].map((item) => (
                    <label key={item} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-5 py-4 text-white transition has-[:checked]:border-[#FF4D00] has-[:checked]:bg-[#FF4D00]/10">
                      <input type="radio" name="medicalConditions" value={item} required className="accent-[#FF4D00]" />
                      {item}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="How Did You Hear About Us?">
                <select className={selectClass} name="source" defaultValue="" required>
                  <option value="" disabled>Select source</option>
                  <option>Google</option>
                  <option>Social Media</option>
                  <option>Referral</option>
                  <option>Others</option>
                </select>
              </Field>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#FF4D00] px-8 py-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_42px_rgba(255,77,0,0.3)] transition hover:-translate-y-1 hover:bg-[#ff641f] md:w-auto"
            >
              Send Message
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  )
}
