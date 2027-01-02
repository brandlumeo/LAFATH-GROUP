import { useState } from 'react'
import CreativeHero from '../components/CreativeHero'
import { BUSINESSES, CONTACT_INFO, CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  topicId: 'general',
  message: '',
}

const HERO_CHANNELS = [
  {
    labelKey: 'phoneLabel',
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`,
  },
  { labelKey: 'emailLabel', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { labelKey: 'messagingLabel', href: CONTACT_INFO.whatsappHref, external: true },
]

function Contact() {
  const [formData, setFormData] = useState(INITIAL_CONTACT)
  const [sent, setSent] = useState(false)
  const { t } = useLanguage()

  const selectedTopicLabel =
    formData.topicId === 'general'
      ? t.contact.generalInquiry
      : t.businesses[formData.topicId]?.name || t.contact.generalInquiry

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="bg-white text-navy-900">
      <CreativeHero
        eyebrow={t.contact.heroEyebrow}
        title={t.contact.heroTitle}
        description={t.contact.heroDescription}
      >
        {/* Staggered conversation made of the real contact channels */}
        <ul className="space-y-4">
          {HERO_CHANNELS.map((channel, index) => (
            <li
              key={channel.labelKey}
              className={index === 1 ? 'sm:pl-20' : index === 2 ? 'sm:pl-8 sm:pr-12' : 'sm:pr-20'}
            >
              <a
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={`group flex items-center justify-between gap-4 rounded-3xl px-6 py-5 transition-transform duration-200 hover:-translate-y-1 ${
                  index === 1
                    ? 'rounded-br-md bg-white text-navy-950'
                    : 'rounded-bl-md border border-white/20 bg-navy-800/80 text-white'
                }`}
              >
                <span className="min-w-0">
                  <span className={`block text-xs font-semibold ${index === 1 ? 'text-navy-700' : 'text-blue-200/90'}`}>
                    {t.contact[channel.labelKey]}
                  </span>
                  <span className="mt-1 block text-lg font-semibold sm:text-xl">
                    {channel.value ?? t.contact.chatWhatsapp}
                  </span>
                </span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </a>
            </li>
          ))}
        </ul>
      </CreativeHero>

      {/* Contact Info + Contact Form */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details + Office Visual */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-navy-900/12 bg-navy-950 shadow-lg">
              <img
                src={CORPORATE_IMAGES.officeTower}
                loading="lazy"
                decoding="async"
                alt={t.contact.officeImageAlt}
                className="h-48 w-full object-cover"
              />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
                {t.contact.channelsEyebrow}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-3xl">
                {t.contact.channelsTitle}
              </h2>
            </div>

            <div className="divide-y divide-navy-900/10 rounded-3xl border border-navy-900/12 bg-navy-900/[0.03] px-6 py-2">
              <div className="py-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-navy-700 uppercase">
                  {t.contact.phoneLabel}
                </p>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="mt-1 block text-base font-semibold text-navy-900 hover:underline"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>

              <div className="py-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-navy-700 uppercase">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="mt-1 block text-base font-semibold text-navy-900 hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="py-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-navy-700 uppercase">
                  {t.contact.messagingLabel}
                </p>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                    />
                  </svg>
                  <span>{t.contact.chatWhatsapp}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-navy-900/15 bg-gradient-to-b from-navy-900 to-navy-950 p-5 sm:p-8 lg:p-7 xl:p-10 text-white shadow-2xl">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
                {t.contact.formEyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-white uppercase">
                {t.contact.formTitle}
              </h2>
              <p className="mt-2 text-sm text-white/75">{t.contact.formSubtitle}</p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-white/20 bg-navy-800/80 p-6 text-sm">
                  <p className="font-display text-base font-semibold tracking-wide text-white uppercase">
                    {t.contact.sentTitle}
                  </p>
                  <p className="mt-2.5 leading-relaxed text-white/80">
                    {t.contact.sentThanks} {formData.name}. {t.contact.sentReceived}{' '}
                    <span className="font-semibold text-white">{selectedTopicLabel}</span>{' '}
                    {t.contact.sentReply} {formData.email}
                    {t.contact.sentSoon ? ` ${t.contact.sentSoon}` : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(INITIAL_CONTACT)
                      setSent(false)
                    }}
                    className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy-950 uppercase transition-colors hover:bg-blue-50"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.contact.labels.name}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.name}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.contact.labels.email}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.email}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.contact.labels.phone}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.phone}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.contact.labels.topic}
                      </label>
                      <select
                        id="contact-topic"
                        name="topicId"
                        value={formData.topicId}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white transition-colors focus:border-white focus:outline-none"
                      >
                        <option value="general">{t.contact.generalInquiry}</option>
                        {BUSINESSES.map((biz) => (
                          <option key={biz.id} value={biz.id}>
                            {t.businesses[biz.id].name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                      {t.contact.labels.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.contact.placeholders.message}
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-full bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-navy-950 uppercase shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    {t.contact.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section id="map" className="scroll-mt-24 border-t border-navy-900/10 bg-navy-900/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
                {t.contact.mapEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-3xl">
                {t.contact.mapTitle}
              </h2>
            </div>
            <a
              href="https://maps.google.com/?q=LAFATH+Group"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy-900 px-5 py-2 text-xs font-semibold tracking-[0.12em] text-navy-900 uppercase transition-colors hover:bg-navy-900 hover:text-white sm:w-auto"
            >
              <span>{t.contact.mapBtn}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-navy-900/15 bg-white shadow-lg">
            <iframe
              title={t.contact.mapFrameTitle}
              src="https://maps.google.com/maps?q=Dubai&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full border-0 sm:h-80 lg:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
