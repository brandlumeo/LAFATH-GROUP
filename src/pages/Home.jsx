import { Link } from 'react-router-dom'
import { BUSINESSES, CONTACT_INFO, CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

function Home() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-navy-900">
      {/* Creative Architectural Corporate Hero */}
      <section className="relative flex min-h-[34rem] min-h-dvh overflow-hidden bg-gradient-to-br from-navy-950 via-[#081d3d] to-navy-900 text-white md:h-screen">
        {/* Masked architectural grid */}
        <div
          aria-hidden="true"
          className="bg-navy-grid hero-grid-mask pointer-events-none absolute inset-0 opacity-70"
        />

        {/* Soft animated ambient light orbs */}
        <div
          aria-hidden="true"
          className="hero-drift pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-navy-600/35 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        />
        <div
          aria-hidden="true"
          className="hero-drift pointer-events-none absolute right-0 -bottom-32 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl [animation-delay:-7s] sm:h-[30rem] sm:w-[30rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-300/10 blur-3xl sm:h-96 sm:w-96"
        />

        {/* Watermark display monogram */}
        <span
          aria-hidden="true"
          className="font-display pointer-events-none absolute -right-10 bottom-6 hidden text-[14rem] leading-none font-bold tracking-widest text-white/[0.03] select-none lg:block xl:text-[18rem]"
        >
          LAFATH
        </span>

        {/* Main hero content */}
        <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8 lg:pt-28 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="max-w-3xl lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-200 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-white/90 uppercase sm:text-[11px]">
                  {CONTACT_INFO.domain} &middot; {t.home.heroEyebrowSuffix}
                </p>
              </div>

              <h1 className="font-display mt-6 bg-gradient-to-b from-white via-white to-blue-200/80 bg-clip-text text-[clamp(2.1rem,6.5vw,4.75rem)] leading-[1.06] font-semibold tracking-[0.06em] text-transparent uppercase">
                {t.brandName}
              </h1>

              <div className="mt-5 flex items-start gap-4">
                <span className="mt-3 hidden h-px w-10 shrink-0 bg-gradient-to-r from-white/70 to-transparent sm:block" />
                <p className="font-serif text-lg text-white/90 italic sm:text-2xl">
                  {t.home.heroSubtitle}
                </p>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {t.home.heroDescription}
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={CONTACT_INFO.storeHref}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-navy-950 uppercase shadow-[0_12px_36px_-8px_rgba(255,255,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                </a>
                <Link
                  to="/about"
                  className="rounded-full border border-white/35 bg-white/[0.05] px-7 py-3.5 text-center text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/15"
                >
                  {t.home.heroSecondaryCta}
                </Link>
              </div>
            </div>

            {/* Right Kinetic Geometric Centerpiece */}
            <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
              <div className="relative flex h-[23rem] w-[23rem] items-center justify-center xl:h-[26rem] xl:w-[26rem]">
                {/* Outer slowly rotating ring */}
                <div
                  aria-hidden="true"
                  className="hero-orbit absolute inset-0 rounded-full border border-white/15"
                >
                  <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.8)]" />
                  <span className="absolute right-0 bottom-1/4 h-1.5 w-1.5 translate-x-1/2 rounded-full bg-sky-200/80" />
                </div>

                {/* Middle dashed counter-rotating ring */}
                <div
                  aria-hidden="true"
                  className="hero-orbit-reverse absolute inset-7 rounded-full border border-dashed border-white/20"
                >
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-blue-200 shadow-[0_0_10px_rgba(191,219,254,0.8)]" />
                </div>

                {/* Inner subtle ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-16 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm"
                />

                {/* Crosshair architectural axes */}
                <span aria-hidden="true" className="absolute inset-x-4 top-1/2 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <span aria-hidden="true" className="absolute inset-y-4 left-1/2 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

                {/* Floating prism card */}
                <div className="hero-float relative flex h-36 w-36 rotate-45 items-center justify-center rounded-3xl border border-white/30 bg-gradient-to-br from-white/15 via-white/[0.05] to-transparent shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-md">
                  <div className="flex -rotate-45 flex-col items-center text-center">
                    <span className="navbar-logo hero-prism-logo drop-shadow-[0_4px_20px_rgba(255,255,255,0.25)]" aria-hidden="true">
                      <img
                        src={import.meta.env.BASE_URL + 'lafath-logo.jpeg'}
                        alt=""
                        width="1080"
                        height="900"
                      />
                    </span>
                    <span className="mt-2 h-px w-10 bg-white/50" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal scroll cue */}
          <a
            href="#businesses"
            aria-label={t.home.sectorsTitle}
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/55 transition-colors hover:text-white md:flex"
          >
            <span className="h-9 w-px bg-gradient-to-b from-transparent via-white/55 to-white" />
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5L8 11l4.5-4.5" />
            </svg>
          </a>
        </div>
      </section>

      {/* Corporate Overview Split Section */}
      <section className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-16 lg:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-950 shadow-2xl">
              <img
                src={CORPORATE_IMAGES.officeTower}
                loading="lazy"
                decoding="async"
                alt={t.home.overviewImageAlt}
                className="h-60 w-full object-cover sm:h-80 lg:h-[26rem]"
              />
            </div>
            <div className="mt-4 rounded-2xl border border-navy-900/10 bg-navy-900 p-6 text-white shadow-xl lg:absolute lg:right-6 lg:-bottom-6 lg:mt-0 lg:w-72">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-white/65 uppercase">
                {t.home.badgeEyebrow}
              </p>
              <p className="font-display mt-1.5 text-lg font-semibold tracking-wide uppercase">
                {t.home.badgeTitle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                {t.home.badgeDescription}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-navy-700 uppercase">
              {t.home.whoWeAre}
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-wide text-navy-900 uppercase sm:text-4xl">
              {t.home.overviewTitle}
            </h2>
            <p className="mt-5 font-serif text-xl text-navy-800 italic">
              &ldquo;{t.home.overviewQuote}&rdquo;
            </p>
            <p className="mt-4 text-sm leading-relaxed text-navy-900/75 sm:text-base">
              {t.home.overviewBodyBefore}{' '}
              <strong className="font-semibold text-navy-900">
                {t.home.overviewBodyHighlight}
              </strong>
              {t.home.overviewBodyAfter}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-navy-800"
              >
                <span>{t.home.overviewPrimaryCta}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-navy-900/25 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-navy-900 uppercase transition-colors hover:bg-navy-900/5"
              >
                {t.home.overviewSecondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Businesses Visual Sector Grid */}
      <section id="businesses" className="mx-auto max-w-7xl border-t border-navy-900/10 px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-navy-900/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-navy-700 uppercase">
              {t.home.sectorsEyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-4xl">
              {t.home.sectorsTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-900/70">
            {t.home.sectorsSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {BUSINESSES.map((biz, index) => {
            const bizT = t.businesses[biz.id]
            return (
              <article
                key={biz.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 ${
                  biz.isLive
                    ? 'border-navy-900 bg-navy-900 text-white shadow-2xl'
                    : 'border-navy-900/15 bg-white text-navy-900 shadow-sm hover:shadow-xl'
                }`}
              >
                {/* Card Image Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                  <img
                    src={biz.image}
                    loading="lazy"
                    decoding="async"
                    alt={bizT.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-900/30 to-transparent"
                  />
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-semibold text-white/80">
                      0{index + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                        biz.isLive
                          ? 'bg-white text-navy-950'
                          : 'border border-white/30 bg-navy-950/75 text-white backdrop-blur-sm'
                      }`}
                    >
                      {biz.isLive && <span className="h-1.5 w-1.5 rounded-full bg-navy-900" />}
                      {bizT.status}
                    </span>
                  </div>
                  <p className="absolute bottom-3 left-4 right-4 text-[11px] font-semibold tracking-[0.18em] text-white/85 uppercase">
                    {bizT.category}
                  </p>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-wide uppercase">
                      {bizT.name}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        biz.isLive ? 'text-white/80' : 'text-navy-900/75'
                      }`}
                    >
                      {bizT.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={biz.isLive ? CONTACT_INFO.storeHref : biz.to}
                      reloadDocument={biz.isLive}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                        biz.isLive
                          ? 'bg-white text-navy-950 hover:bg-blue-50'
                          : 'border border-navy-900/20 text-navy-900 hover:bg-navy-900 hover:text-white'
                      }`}
                    >
                      <span>{bizT.actionLabel}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* People, Culture & Contact Visual Banner */}
      <section className="border-t border-navy-900/10 bg-navy-900/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-900/15 bg-navy-900 text-white shadow-2xl lg:grid-cols-12">
            <div className="relative aspect-[16/10] bg-navy-950 sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-72">
              <img
                src={CORPORATE_IMAGES.team}
                loading="lazy"
                decoding="async"
                alt={t.home.teamImageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-900/40"
              />
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7 lg:p-12">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-white/65 uppercase">
                {t.home.careersBannerEyebrow}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-white uppercase sm:text-3xl">
                {t.home.careersBannerTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {t.home.careersBannerBody}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/careers"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase transition-colors hover:bg-blue-50"
                >
                  {t.home.exploreCareers}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
                >
                  {t.home.contactUs}
                </Link>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
                >
                  {t.home.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
