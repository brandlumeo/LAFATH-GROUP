import { Link } from 'react-router-dom'
import { BUSINESSES, CONTACT_INFO, CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

function Home() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-navy-900">
      {/* Full-Bleed Corporate Photographic Hero */}
      <section className="relative overflow-hidden bg-black text-white">
        <img
          src={CORPORATE_IMAGES.skyline}
          alt={t.home.heroImageAlt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-white/70" />
              <p className="text-[11px] font-semibold tracking-[0.28em] text-white/90 uppercase">
                {CONTACT_INFO.domain} &middot; {t.home.heroEyebrowSuffix}
              </p>
            </div>

            <h1 className="font-display mt-5 text-[clamp(1.85rem,7.5vw,2.5rem)] leading-[1.15] font-semibold tracking-[0.06em] text-white uppercase sm:text-6xl lg:text-7xl">
              {t.brandName}
            </h1>
            <p className="mt-4 font-serif text-xl text-white/95 italic sm:text-2xl">
              {t.home.heroSubtitle}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              {t.home.heroDescription}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to={CONTACT_INFO.storeHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-navy-950 uppercase shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>{t.home.heroPrimaryCta}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/about"
                className="text-center rounded-full border border-white/55 bg-black/35 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {t.home.heroSecondaryCta}
              </Link>
            </div>
          </div>

          {/* Bottom Division Strip inside Hero */}
          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/25 pt-6 min-[400px]:grid-cols-2 md:grid-cols-4 sm:gap-4">
            {BUSINESSES.map((biz, index) => {
              const bizT = t.businesses[biz.id]
              return (
                <Link
                  key={biz.id}
                  to={biz.to}
                  className="group rounded-2xl border border-white/25 bg-black/45 p-4 backdrop-blur-md transition-all hover:border-white/55 hover:bg-black/65"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[11px] text-white/70">0{index + 1}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-semibold tracking-wider uppercase ${
                        biz.isLive
                          ? 'bg-white text-navy-950'
                          : 'border border-white/35 text-white/90'
                      }`}
                    >
                      {bizT.status}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold tracking-wide text-white uppercase group-hover:underline">
                    {bizT.shortName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/75">{bizT.category}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Corporate Overview Split Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-950 shadow-2xl">
              <img
                src={CORPORATE_IMAGES.officeTower}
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

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-navy-800"
              >
                <span>{t.home.overviewPrimaryCta}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-navy-900/25 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-navy-900 uppercase transition-colors hover:bg-navy-900/5"
              >
                {t.home.overviewSecondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Highlights Counter Band */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-y-0 lg:px-8">
          {t.home.highlights.map((item) => (
            <div key={item.label} className="px-2 py-7 text-center sm:px-4 sm:py-12">
              <p className="font-display text-3xl font-semibold tracking-wider text-white sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/65 uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Businesses Visual Sector Grid */}
      <section id="businesses" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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
                <div className="relative h-48 overflow-hidden bg-navy-950">
                  <img
                    src={biz.image}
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
                  <p className="absolute bottom-3 left-4 text-[11px] font-semibold tracking-[0.18em] text-white/85 uppercase">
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
                      to={biz.to}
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
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-900/15 bg-navy-900 text-white shadow-2xl lg:grid-cols-12">
            <div className="relative min-h-56 bg-navy-950 lg:col-span-5">
              <img
                src={CORPORATE_IMAGES.team}
                alt={t.home.teamImageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-900/40"
              />
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-12 lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-white/65 uppercase">
                {t.home.careersBannerEyebrow}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-white uppercase sm:text-3xl">
                {t.home.careersBannerTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {t.home.careersBannerBody}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/careers"
                  className="rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase transition-colors hover:bg-blue-50"
                >
                  {t.home.exploreCareers}
                </Link>
                <Link
                  to="/contact"
                  className="rounded-full border border-white/35 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
                >
                  {t.home.contactUs}
                </Link>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/35 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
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
