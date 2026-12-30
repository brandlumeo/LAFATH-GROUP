import { CORPORATE_IMAGES, DESKTOP_HERO_IMAGES } from '../data/navigation'

function PageHero({ eyebrow, title, description, image = CORPORATE_IMAGES.skyline }) {
  return (
    <section className="relative flex min-h-[22rem] min-h-[68svh] overflow-hidden border-b border-black/10 bg-black text-white sm:min-h-[72vh] lg:min-h-[75vh]">
      <picture>
        {DESKTOP_HERO_IMAGES[image] && (
          <source media="(min-width: 768px) and (orientation: landscape)" srcSet={DESKTOP_HERO_IMAGES[image]} />
        )}
        <img
          src={image}
          fetchPriority="high"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-32 lg:pb-20">
        {eyebrow && (
          <div className="flex items-center gap-3">
            <span className="h-px w-8 shrink-0 bg-white/70" />
            <p className="text-[11px] font-semibold tracking-[0.28em] text-white/90 uppercase">
              {eyebrow}
            </p>
          </div>
        )}
        <h1 className="font-display mt-4 max-w-3xl text-[clamp(1.65rem,6.5vw,1.875rem)] leading-tight font-semibold tracking-[0.06em] text-white uppercase sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHero
