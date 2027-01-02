import { Link } from 'react-router-dom'
import CreativeHero from '../components/CreativeHero'
import { BUSINESSES, CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

function About() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-navy-900">
      <CreativeHero
        eyebrow={t.about.heroEyebrow}
        title={t.about.heroTitle}
        description={t.about.heroDescription}
      >
        {/* One shared name, completed by each division */}
        <div>
          <p className="font-display text-[clamp(3rem,8vw,6rem)] leading-tight font-bold text-white">
            {t.about.nameLabel}
          </p>
          <ul className="mt-2">
            {BUSINESSES.map((business) => {
              const bizT = t.businesses[business.id]
              return (
                <li key={business.id}>
                  <Link
                    to={business.to}
                    className="group flex items-baseline justify-between gap-4 border-t border-white/20 py-3 transition-[padding] duration-300 hover:pl-4 sm:py-4"
                  >
                    <span
                      className={`font-display text-2xl font-semibold transition-colors duration-300 group-hover:text-white sm:text-4xl ${
                        business.isLive ? 'text-white' : 'text-blue-200/70'
                      }`}
                    >
                      {bizT.shortName}
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-blue-200 sm:text-sm">{bizT.status}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </CreativeHero>

      {/* Name and Meaning with Architecture Image */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
              {t.about.identityEyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-4xl">
              {t.about.identityTitle}
            </h2>
            <p className="mt-4 font-serif text-xl text-navy-800 italic">
              &ldquo;{t.about.identityQuote}&rdquo;
            </p>
            <div className="mt-6 rounded-3xl border border-navy-900/12 bg-navy-900/[0.03] p-5 sm:p-7">
              <p className="font-display text-base font-semibold tracking-[0.2em] text-navy-900 uppercase">
                {t.about.nameLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                {t.about.nameBodyBefore ? `${t.about.nameBodyBefore} ` : ''}
                <strong className="font-semibold text-navy-900">{t.about.nameBodyStrong}</strong>{' '}
                {t.about.nameBodyAfter}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-navy-900/12 bg-navy-950 shadow-2xl lg:col-span-6">
            <img
              src={CORPORATE_IMAGES.architecture}
              loading="lazy"
              decoding="async"
              alt={t.about.architectureImageAlt}
              className="h-60 w-full object-cover sm:h-80 lg:h-[26rem]"
            />
          </div>
        </div>
      </section>

      {/* Vision and Promise */}
      <section className="relative overflow-hidden border-y border-white/10 bg-navy-950 text-white">
        <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/15 bg-navy-900/85 p-5 sm:p-8 shadow-xl sm:p-10">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-white/55 uppercase">
                {t.about.visionEyebrow}
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-wide text-white uppercase">
                {t.about.visionTitle}
              </h2>
              <div className="mt-4 h-px w-12 bg-white/30" />
              <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
                {t.about.visionBody}
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-navy-900/85 p-5 sm:p-8 shadow-xl sm:p-10">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-white/55 uppercase">
                {t.about.promiseEyebrow}
              </p>
              <h2 className="font-display mt-3 text-2xl font-semibold tracking-wide text-white uppercase">
                {t.about.promiseTitle}
              </h2>
              <div className="mt-4 h-px w-12 bg-white/30" />
              <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
                {t.about.promiseBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars & Team Photo */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-navy-900/12 bg-navy-950 shadow-xl lg:col-span-5">
            <img
              src={CORPORATE_IMAGES.meeting}
              loading="lazy"
              decoding="async"
              alt={t.about.meetingImageAlt}
              className="h-60 w-full object-cover sm:h-80 lg:h-96"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
              {t.about.pillarsEyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-3xl">
              {t.about.pillarsTitle}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.about.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="font-display text-xs font-semibold text-navy-700">
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-3 text-base font-semibold tracking-wide text-navy-900 uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-900/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Group Snapshot */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-navy-900/15 bg-navy-900 p-5 sm:p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
              {t.about.snapshotEyebrow}
            </p>
            <h3 className="font-display mt-1 text-xl font-semibold tracking-wide uppercase">
              {t.about.snapshotTitle}
            </h3>
            <p className="mt-2 text-sm text-white/75">
              {BUSINESSES.map((b) => {
                const bizT = t.businesses[b.id]
                return `${bizT.shortName} (${bizT.status})`
              }).join(' · ')}
            </p>
          </div>
          <Link
            to="/contact"
            className="w-full shrink-0 rounded-full bg-white px-6 py-3 text-center text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase transition-colors hover:bg-blue-50 sm:w-auto"
          >
            {t.about.snapshotCta}
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
