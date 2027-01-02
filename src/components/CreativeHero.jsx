/* Image-free page hero: copy on the left, a page-specific visual (children) on the right. */
function CreativeHero({ eyebrow, title, description, footer, children }) {
  return (
    <section className="relative flex flex-col overflow-hidden bg-gradient-to-br from-navy-950 via-[#081d3d] to-navy-900 text-white lg:min-h-[75vh]">
      <div
        aria-hidden="true"
        className="bg-navy-grid hero-grid-mask pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="hero-drift pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-navy-600/35 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="hero-drift pointer-events-none absolute right-0 -bottom-32 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl [animation-delay:-7s] sm:h-[30rem] sm:w-[30rem]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.24em] text-blue-200/90 uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display mt-4 bg-gradient-to-b from-white via-white to-blue-200/80 bg-clip-text text-[clamp(1.9rem,5vw,3.5rem)] leading-tight font-semibold tracking-[0.04em] text-transparent [html[lang=ml]_&]:py-1 [html[lang=ml]_&]:leading-normal [html[lang=ml]_&]:tracking-normal uppercase">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {description}
          </p>
        </div>
        <div className="lg:col-span-6">{children}</div>
      </div>

      {footer}
    </section>
  )
}

export default CreativeHero
