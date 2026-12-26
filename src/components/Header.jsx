import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BUSINESSES, CONTACT_INFO, NAV_LINKS } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

function Header() {
  const [mobileOpenPath, setMobileOpenPath] = useState(null)
  const [businessesOpenPath, setBusinessesOpenPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)
  const mobileToggleRef = useRef(null)
  const { pathname } = useLocation()
  const { language, setLanguage, t } = useLanguage()

  const mobileOpen = mobileOpenPath === pathname
  const businessesOpen = businessesOpenPath === pathname

  const closeMenus = () => {
    setMobileOpenPath(null)
    setBusinessesOpenPath(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!businessesOpen) return

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setBusinessesOpenPath(null)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') setBusinessesOpenPath(null)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [businessesOpen])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileOpenPath(null)
        mobileToggleRef.current?.focus()
      }
    }
    const media = window.matchMedia('(min-width: 1280px)')
    const handleResize = () => {
      if (media.matches) setMobileOpenPath(null)
    }
    document.addEventListener('keydown', handleEscape)
    media.addEventListener('change', handleResize)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      media.removeEventListener('change', handleResize)
    }
  }, [mobileOpen])

  const navLinkClass = ({ isActive }) =>
    `relative block py-2 text-[13px] font-medium tracking-[0.06em] transition-colors ${
      isActive
        ? 'text-white after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:bg-white'
        : 'text-white/70 hover:text-white'
    }`

  const isBusinessesActive = pathname.startsWith('/businesses')

  const renderLanguageSwitcher = (compact = false) => (
    <div
      role="group"
      aria-label={t.header.languageLabel}
      className="inline-flex shrink-0 items-center rounded-full border border-white/20 p-0.5"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-full font-medium tracking-[0.16em] transition-colors ${
          compact ? 'min-h-9 px-2 py-1 text-[11px]' : 'min-h-9 px-3 py-1 text-[11px]'
        } ${
          language === 'en' ? 'bg-white text-navy-950' : 'text-white/80 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ml')}
        aria-pressed={language === 'ml'}
        aria-label="മലയാളം"
        className={`rounded-full font-medium transition-colors ${
          compact ? 'min-h-9 px-2 py-1 text-[11px]' : 'min-h-9 px-3 py-1 text-[11px]'
        } ${
          language === 'ml' ? 'bg-white text-navy-950' : 'text-white/80 hover:text-white'
        }`}
      >
        {compact ? <><span className="min-[400px]:hidden">ML</span><span className="hidden min-[400px]:inline">മലയാളം</span></> : 'മലയാളം'}
      </button>
    </div>
  )

  return (
    <header
      className={`site-header fixed top-0 right-0 left-0 z-50 text-white transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/15 bg-navy-950/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="header-bar mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenus}
          aria-label={t.brandName}
          className="group flex min-w-0 shrink-0 items-center transition-opacity hover:opacity-90"
        >
          <span className="navbar-logo shrink-0">
            <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
              <defs>
                <filter id="lafath-logo-remove-background" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1
                            0 0 0 0 1
                            0 0 0 0 1
                            0.26575 0.894 0.09025 0 -0.25"
                  />
                </filter>
              </defs>
            </svg>
            <img
              src={import.meta.env.BASE_URL + 'lafath-logo.jpeg'}
              alt="LAFATH Group"
              width="1080"
              height="900"
            />
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label={t.header.mainNavLabel} className="hidden items-center gap-4 xl:flex 2xl:gap-7">
          <NavLink to="/" end onClick={closeMenus} className={navLinkClass}>
            {t.header.nav['/']}
          </NavLink>
          <NavLink to="/about" onClick={closeMenus} className={navLinkClass}>
            {t.header.nav['/about']}
          </NavLink>

          {/* Our Businesses Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setBusinessesOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={businessesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 py-1 text-[13px] font-medium tracking-[0.06em] transition-colors ${
                isBusinessesActive || businessesOpen
                  ? 'text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <span>{t.header.ourBusinesses}</span>
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`h-4 w-4 transition-transform duration-200 ${businessesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {businessesOpen && (
              <div className="business-dropdown absolute left-0 mt-4 w-72 rounded-2xl border border-white/15 bg-navy-900/98 p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                <p className="px-3 pt-1 pb-2 text-[10px] font-semibold tracking-[0.22em] text-white/50 uppercase">
                  {t.header.groupDivisions}
                </p>
                {BUSINESSES.map((biz) => {
                  const bizT = t.businesses[biz.id]
                  return (
                    <Link
                      key={biz.id}
                      to={biz.to}
                      onClick={closeMenus}
                      className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm text-white transition-colors hover:bg-navy-800"
                    >
                      <div>
                        <p className="font-medium">{bizT.name}</p>
                        <p className="text-[11px] text-white/55">{bizT.category}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
                          biz.isLive
                            ? 'bg-white text-navy-900'
                            : 'border border-white/20 bg-white/10 text-white/75'
                        }`}
                      >
                        {bizT.status}
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {NAV_LINKS.filter((item) => item.to !== '/' && item.to !== '/about').map((item) => (
            <NavLink key={item.to} to={item.to} onClick={closeMenus} className={navLinkClass}>
              {t.header.nav[item.to]}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions (Language + Store) */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          {renderLanguageSwitcher()}
          <a
            href={CONTACT_INFO.storeHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
          >
            <span>{t.header.visitStore}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* Mobile/Tablet Right Controls */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          {renderLanguageSwitcher(true)}
          <button
            type="button"
            ref={mobileToggleRef}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-label={t.header.toggleMenuLabel}
            className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl border border-white/20 p-2 text-white transition-colors hover:bg-navy-800"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="mobile-navigation border-t border-white/10 bg-navy-950 px-4 py-4 xl:hidden">
          <nav aria-label={t.header.mobileNavLabel} className="mx-auto flex max-w-3xl flex-col gap-1">
            <NavLink to="/" end onClick={closeMenus} className={navLinkClass}>
              {t.header.nav['/']}
            </NavLink>
            <NavLink to="/about" onClick={closeMenus} className={navLinkClass}>
              {t.header.nav['/about']}
            </NavLink>

            <div className="rounded-2xl border border-white/15 bg-navy-900/90 p-3.5">
              <p className="mb-2.5 text-[10px] font-semibold tracking-[0.2em] text-white/60 uppercase">
                {t.header.ourBusinesses}
              </p>
              <div className="flex flex-col gap-1">
                {BUSINESSES.map((biz) => {
                  const bizT = t.businesses[biz.id]
                  return (
                    <Link
                      key={biz.id}
                      to={biz.to}
                      onClick={closeMenus}
                      className="flex min-h-11 items-center justify-between gap-2 text-sm text-white/90 hover:text-white"
                    >
                      <span className="min-w-0">{bizT.name}</span>
                      <span
                        className={`max-w-[45%] shrink-0 rounded-full px-2 py-0.5 text-right text-[10px] font-semibold uppercase ${
                          biz.isLive ? 'bg-white text-navy-900' : 'text-white/65'
                        }`}
                      >
                        {bizT.status}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {NAV_LINKS.filter((item) => item.to !== '/' && item.to !== '/about').map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMenus} className={navLinkClass}>
                {t.header.nav[item.to]}
              </NavLink>
            ))}

            <div className="mt-2 flex items-center border-t border-white/10 pt-4">
              <a
                href={CONTACT_INFO.storeHref}
                onClick={closeMenus}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-4 py-2 text-center text-xs font-semibold tracking-wider text-navy-950 uppercase"
              >
                {t.header.visitStore}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
