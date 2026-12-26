import { Link } from 'react-router-dom'
import { BUSINESSES, CONTACT_INFO, NAV_LINKS } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

const CURRENT_YEAR = new Date().getFullYear()

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/lafathgroup?fqnt=MmNvcWlsMHNqb2Jk',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61597701099461',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h-3a4 4 0 00-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 011-1h3V3z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/lafath-group-234a4a457',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path strokeLinecap="round" d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 014 0v3" />
      </svg>
    ),
  },
]

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative bg-navy-950 text-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-12 xl:gap-10">
          {/* Brand Summary */}
          <div className="xl:col-span-4">
            <Link to="/" className="font-display text-xl font-semibold tracking-[0.26em] text-white uppercase">
              {t.brandName}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              {t.footer.tagline}
            </p>
            <div className="mt-6">
              <a
                href={CONTACT_INFO.storeHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>{t.footer.visitStore}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="xl:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white/50 uppercase">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/75 transition-colors hover:text-white">
                    {t.header.nav[item.to]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Businesses */}
          <div className="xl:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white/50 uppercase">
              {t.footer.businessesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUSINESSES.map((biz) => {
                const bizT = t.businesses[biz.id]
                return (
                  <li key={biz.id} className="flex flex-wrap items-center justify-between gap-2">
                    <Link to={biz.to} className="text-white/75 transition-colors hover:text-white">
                      {bizT.name}
                    </Link>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
                        biz.isLive
                          ? 'bg-white/15 text-white'
                          : 'border border-white/15 text-white/55'
                      }`}
                    >
                      {bizT.status}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="xl:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white/50 uppercase">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`} className="transition-colors hover:text-white">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="transition-colors hover:text-white">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-1 text-xs font-medium">
                <Link
                  to={CONTACT_INFO.mapHref}
                  className="text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white"
                >
                  {t.footer.googleMap}
                </Link>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label={t.footer.whatsapp}
                title={t.footer.whatsapp}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-navy-950"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12.03 2a9.94 9.94 0 0 0-8.6 14.92L2 22l5.22-1.37A9.98 9.98 0 1 0 12.03 2Zm0 18.3a8.3 8.3 0 0 1-4.24-1.16l-.3-.18-3.1.82.83-3.02-.2-.31A8.3 8.3 0 1 1 12.03 20.3Zm4.57-6.21c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.53.06-.25-.12-1.05-.38-2-.99-.74-.49-1.23-1.1-1.38-1.34-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.23.89 2.41 1.01 2.58.13.16 1.75 2.67 4.24 3.74.59.26 1.05.42 1.41.54.59.18 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z"/>
                </svg>
              </a>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t.footer.socialLabels[social.name]}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-navy-950"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 text-center md:text-left border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row">
          <p>&copy; {CURRENT_YEAR} {t.brandName} ({CONTACT_INFO.domain}). {t.footer.rightsReserved}</p>
          <p>{t.footer.languageNote}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
