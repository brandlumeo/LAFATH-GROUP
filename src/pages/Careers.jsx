import { useState } from 'react'
import CreativeHero from '../components/CreativeHero'
import { CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

const JOB_IDS = [
  'boutique-associate',
  'ecommerce-coordinator',
  'trading-executive',
  'garage-advisor',
]

// Hero staircase, listed from the bottom step to the top one.
const STEP_OFFSETS = ['', 'pl-4 sm:pl-12', 'pl-8 sm:pl-24', 'pl-12 sm:pl-36']
const STEP_TONES = ['bg-navy-800', 'bg-navy-700', 'bg-navy-600', 'bg-[#2a5ba6]']

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  positionId: JOB_IDS[0],
  resumeLink: '',
  message: '',
}

function Careers() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLanguage()

  const selectedPositionTitle =
    formData.positionId === 'general'
      ? t.careers.generalApplication
      : t.careers.jobs[formData.positionId]?.title || t.careers.generalApplication

  const handleSelectRole = (roleId) => {
    setFormData((prev) => ({ ...prev, positionId: roleId }))
    setSubmitted(false)
    document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-white text-navy-900">
      <CreativeHero
        eyebrow={t.careers.heroEyebrow}
        title={t.careers.heroTitle}
        description={t.careers.heroDescription}
      >
        {/* Career staircase: each step jumps to the form with that role selected */}
        <ul className="flex flex-col-reverse gap-3">
          {JOB_IDS.map((jobId, index) => {
            const job = t.careers.jobs[jobId]
            return (
              <li key={jobId} className={STEP_OFFSETS[index]}>
                <button
                  type="button"
                  onClick={() => handleSelectRole(jobId)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 px-5 py-4 text-left transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy-950 ${STEP_TONES[index]}`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold sm:text-base">{job.title}</span>
                    <span className="mt-1 block text-xs opacity-80">
                      {job.division} &middot; {job.location}
                    </span>
                  </span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                </button>
              </li>
            )
          })}
        </ul>
      </CreativeHero>

      {/* Culture Highlight Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center overflow-hidden rounded-3xl border border-navy-900/12 bg-navy-900/[0.03] lg:grid-cols-12">
          <div className="relative aspect-[16/10] bg-navy-950 sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-64">
            <img
              src={CORPORATE_IMAGES.team}
              loading="lazy"
              decoding="async"
              alt={t.careers.cultureImageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
              {t.careers.cultureEyebrow}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-wide text-navy-900 uppercase">
              {t.careers.cultureTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/75 sm:text-base">
              {t.careers.cultureBody}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Job Openings List */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-navy-900/10 pb-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-navy-700 uppercase">
                  {t.careers.openingsEyebrow}
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold tracking-wide text-navy-900 uppercase sm:text-3xl">
                  {t.careers.openingsTitle}
                </h2>
              </div>
              <span className="text-xs font-semibold tracking-wider text-navy-700 uppercase">
                {JOB_IDS.length} {t.careers.rolesCountSuffix}
              </span>
            </div>

            <div className="mt-8 space-y-5">
              {JOB_IDS.map((jobId, index) => {
                const job = t.careers.jobs[jobId]
                return (
                  <article
                    key={jobId}
                    className="rounded-3xl border border-navy-900/12 bg-white p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-900/30 hover:shadow-lg"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-xs font-semibold text-navy-900/40">
                          0{index + 1}
                        </span>
                        <span className="rounded-full bg-navy-900 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
                          {job.division}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-navy-700">
                        {job.type} &middot; {job.location}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-semibold tracking-wide text-navy-900 uppercase sm:text-xl">
                      {job.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-navy-900/75">{job.summary}</p>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => handleSelectRole(jobId)}
                        className="inline-flex items-center gap-2 rounded-full border border-navy-900 px-5 py-2 text-xs font-semibold tracking-[0.12em] text-navy-900 uppercase transition-colors hover:bg-navy-900 hover:text-white"
                      >
                        <span>{t.careers.applyRoleBtn}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Application Form */}
          <div id="apply-form" className="scroll-mt-24 lg:col-span-5">
            <div className="career-form-panel overflow-hidden rounded-3xl border border-navy-900/15 bg-gradient-to-b from-navy-900 to-navy-950 p-5 sm:p-8 lg:p-6 xl:p-9 text-white shadow-2xl">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60 uppercase">
                {t.careers.formEyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-white uppercase">
                {t.careers.formTitle}
              </h2>
              <p className="mt-2 text-sm text-white/75">{t.careers.formSubtitle}</p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-white/20 bg-navy-800/80 p-6 text-sm">
                  <p className="font-display text-base font-semibold tracking-wide text-white uppercase">
                    {t.careers.submittedTitle}
                  </p>
                  <p className="mt-2.5 leading-relaxed text-white/80">
                    {t.careers.submittedThanks} {formData.fullName}. {t.careers.submittedFor}{' '}
                    <span className="font-semibold text-white">{selectedPositionTitle}</span>{' '}
                    {t.careers.submittedRecorded} {formData.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(INITIAL_FORM)
                      setSubmitted(false)
                    }}
                    className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy-950 uppercase transition-colors hover:bg-blue-50"
                  >
                    {t.careers.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                      {t.careers.labels.fullName}
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={t.careers.placeholders.fullName}
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.careers.labels.email}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.careers.placeholders.email}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {t.careers.labels.phone}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.careers.placeholders.phone}
                        className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="positionId" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                      {t.careers.labels.position}
                    </label>
                    <select
                      id="positionId"
                      name="positionId"
                      value={formData.positionId}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white transition-colors focus:border-white focus:outline-none"
                    >
                      {JOB_IDS.map((jobId) => (
                        <option key={jobId} value={jobId}>
                          {t.careers.jobs[jobId].title}
                        </option>
                      ))}
                      <option value="general">{t.careers.generalApplication}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="resumeLink" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                      {t.careers.labels.resumeLink}
                    </label>
                    <input
                      id="resumeLink"
                      name="resumeLink"
                      type="url"
                      value={formData.resumeLink}
                      onChange={handleChange}
                      placeholder={t.careers.placeholders.resumeLink}
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                      {t.careers.labels.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.careers.placeholders.message}
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-navy-800/80 px-4 py-2.5 text-sm text-white placeholder-white/40 transition-colors focus:border-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-navy-950 uppercase shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    {t.careers.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Careers
