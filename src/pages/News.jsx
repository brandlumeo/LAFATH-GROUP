import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { CORPORATE_IMAGES } from '../data/navigation'
import { useLanguage } from '../hooks/useLanguage'

const NEWS_ITEMS = [
  {
    id: 'boutique-launch',
    category: 'Launches',
    featured: true,
    image: CORPORATE_IMAGES.urbanRetail,
    ctaTo: '/businesses/boutique',
  },
  {
    id: 'men-update',
    category: 'Launches',
    image: CORPORATE_IMAGES.architecture,
  },
  {
    id: 'trading-update',
    category: 'Updates',
    image: CORPORATE_IMAGES.skyline,
  },
  {
    id: 'garage-update',
    category: 'Launches',
    image: CORPORATE_IMAGES.enterprise,
  },
  {
    id: 'group-portal',
    category: 'Updates',
    image: CORPORATE_IMAGES.meeting,
  },
]

const CATEGORIES = ['All', 'Launches', 'Updates']

function News() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { t } = useLanguage()

  const filteredNews =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory)

  const featuredItem = filteredNews.find((item) => item.featured)
  const remainingItems = filteredNews.filter((item) => item !== featuredItem)
  const featuredT = featuredItem ? t.news.items[featuredItem.id] : null

  return (
    <div className="bg-white text-navy-900">
      <PageHero
        eyebrow={t.news.heroEyebrow}
        title={t.news.heroTitle}
        description={t.news.heroDescription}
        image={CORPORATE_IMAGES.officeTower}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-900/10 pb-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                  selectedCategory === category
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'border border-navy-900/20 bg-white text-navy-900 hover:bg-navy-900/5'
                }`}
              >
                {t.news.categories[category]}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium tracking-wide text-navy-900/60 uppercase">
            {filteredNews.length}{' '}
            {filteredNews.length === 1 ? t.news.updateSingular : t.news.updatePlural}
          </p>
        </div>

        {/* Featured Story with Split Image */}
        {featuredItem && featuredT && (
          <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-900/15 bg-navy-950 text-white shadow-2xl lg:grid-cols-12">
            <div className="relative aspect-[16/10] bg-navy-900 sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-72">
              <img
                src={featuredItem.image}
                loading="lazy"
                decoding="async"
                alt={featuredT.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase">
                <span className="rounded-full bg-white px-3 py-0.5 text-navy-950">
                  {t.news.featuredPrefix} &middot; {featuredT.categoryLabel}
                </span>
                <span className="text-white/70">{featuredT.date}</span>
              </div>
              <h2 className="font-display mt-4 text-2xl font-semibold tracking-wide text-white uppercase sm:text-3xl">
                {featuredT.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {featuredT.summary}
              </p>
              {featuredItem.ctaTo && featuredT.ctaLabel && (
                <div className="mt-6">
                  <Link
                    to={featuredItem.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] text-navy-950 uppercase transition-colors hover:bg-blue-50"
                  >
                    <span>{featuredT.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              )}
            </div>
          </article>
        )}

        {/* News Grid with Card Images */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
          {remainingItems.map((item) => {
            const itemT = t.news.items[item.id]
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-navy-900/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden bg-navy-950">
                  <img
                    src={item.image}
                    loading="lazy"
                    decoding="async"
                    alt={itemT.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                  />
                  <div className="absolute right-4 bottom-3 left-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase">
                    <span className="rounded-full bg-white px-3 py-0.5 text-navy-950">
                      {itemT.categoryLabel}
                    </span>
                    <span className="text-white/90">{itemT.date}</span>
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <h2 className="font-display text-xl font-semibold tracking-wide text-navy-900 uppercase">
                    {itemT.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy-900/75">{itemT.summary}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default News
