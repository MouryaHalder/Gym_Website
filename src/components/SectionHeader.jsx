export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <div className={`reveal mx-auto flex max-w-4xl flex-col ${alignment}`}>
      {eyebrow && <span className="mb-5 h-1 w-14 rounded-full bg-[#FF4D00]" aria-hidden="true" />}
      <h2 className="font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#BDBDBD] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
