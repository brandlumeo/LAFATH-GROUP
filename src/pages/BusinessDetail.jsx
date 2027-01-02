import { Link, useParams } from 'react-router-dom'
import CreativeHero from '../components/CreativeHero'
import { BUSINESSES, CONTACT_INFO } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

const PANEL_TONES = {
  boutique: 'bg-navy-800',
  men: 'bg-navy-700',
  trading: 'bg-navy-600',
  garage: 'bg-[#2a5ba6]',
}

const HERO_CTA_CLASS =
  'inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline'

function BusinessDetail() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const business = BUSINESSES.find((item) => item.id === slug) || BUSINESSES[0]
  const bizT = t.businesses[business.id]

  return (
    <div className="bg-white text-navy-900">
      <CreativeHero
        eyebrow={`${bizT.category} · ${bizT.status}`}
        title={bizT.name}
        description={bizT.description}
      >
        {/* Row of shopfront doors: the current division stands open, the others link across */}
        <div className="flex h-80 gap-2 sm:h-96 sm:gap-3">
          {BUSINESSES.map((item) => {
            const itemT = t.businesses[item.id]

            if (item.id === business.id) {
              return (
                <div
                  key={item.id}
                  className="flex min-w-0 flex-1 flex-col justify-between rounded-2xl bg-white p-5 text-navy-950 sm:p-8"
                >
                  <p className="text-xs font-semibold text-navy-700 sm:text-sm">{itemT.status}</p>
                  <div>
                    <p className="font-display text-xl leading-snug font-semibold sm:text-3xl [html[lang=ml]_&]:text-base sm:[html[lang=ml]_&]:text-2xl">
                      {itemT.detailHeading}
                    </p>
                    <div className="mt-5">
                      {item.isLive ? (
                        <a href={CONTACT_INFO.storeHref} className={HERO_CTA_CLASS}>
                          {itemT.actionLabel} <span aria-hidden="true">&rarr;</span>
                        </a>
                      ) : (
                        <Link to="/contact" className={HERO_CTA_CLASS}>
                          {itemT.detailCta} <span aria-hidden="true">&rarr;</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.id}
                to={item.to}
                aria-label={itemT.name}
                className={`flex w-12 shrink-0 items-end justify-center rounded-2xl border border-white/15 pb-5 text-white transition-[width,background-color,color] duration-300 hover:bg-blue-100 hover:text-navy-950 sm:w-20 sm:hover:w-24 ${PANEL_TONES[item.id]}`}
              >
                <span className="font-display rotate-180 text-base font-semibold whitespace-nowrap [writing-mode:vertical-rl] sm:text-xl">
                  {itemT.shortName}
                </span>
              </Link>
            )
          })}
        </div>
      </CreativeHero>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase ${
                  business.isLive
                    ? 'bg-navy-900 text-white'
                    : 'border border-navy-900/20 bg-navy-900/5 text-navy-900'
                }`}
              >
                {business.isLive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                {bizT.status}
              </span>

              <h2 className="font-display mt-4 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-3xl">
                {bizT.detailHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                {bizT.detailBody}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-navy-900 px-6 py-3 text-center text-xs font-semibold tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  {bizT.detailCta}
                </Link>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-navy-900/25 px-6 py-3 text-center text-xs font-semibold tracking-wider text-navy-900 uppercase transition-colors hover:bg-navy-900/5"
                >
                  {t.businessDetail.chatWhatsapp}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-navy-900/15 bg-navy-900 p-5 sm:p-8 text-white shadow-xl lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
              {t.businessDetail.allDivisions}
            </p>
            <div className="mt-5 space-y-3">
              {BUSINESSES.map((item) => {
                const itemT = t.businesses[item.id]
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-sm transition-colors ${
                      item.id === business.id
                        ? 'border-white bg-white text-navy-900'
                        : 'border-white/15 bg-navy-800/60 text-white hover:bg-navy-800'
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{itemT.name}</p>
                      <p
                        className={`text-[11px] ${
                          item.id === business.id ? 'text-navy-700' : 'text-white/60'
                        }`}
                      >
                        {itemT.category}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold tracking-wider uppercase opacity-85">
                      {itemT.status}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BusinessDetail
