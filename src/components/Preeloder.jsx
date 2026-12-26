import { useEffect, useState } from 'react'

function Preeloder() {
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const startedAt = performance.now()
    let fadeTimer
    let removeTimer
    let finished = false

    const finish = () => {
      if (finished) return
      finished = true
      window.clearTimeout(maxWait)
      window.removeEventListener('load', finish)

      // A short minimum keeps the screen from flashing on fast connections.
      const remaining = Math.max(0, 900 - (performance.now() - startedAt))
      fadeTimer = window.setTimeout(() => {
        setPhase('leaving')
        removeTimer = window.setTimeout(() => setPhase('done'), 240)
      }, remaining)
    }

    // Do not block the site on slow external images or fonts.
    const maxWait = window.setTimeout(finish, 1500)
    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }

    return () => {
      window.removeEventListener('load', finish)
      window.clearTimeout(maxWait)
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={`site-preloader ${phase === 'leaving' ? 'site-preloader--leaving' : ''}`}
      role="status"
      aria-label="Loading LAFATH Group"
    >
      <span className="navbar-logo preloader-logo" aria-hidden="true">
        <img
          src={import.meta.env.BASE_URL + 'lafath-logo.jpeg'}
          alt=""
          width="1080"
          height="900"
          fetchPriority="high"
        />
      </span>
      <span className="preloader-spinner" aria-hidden="true" />
    </div>
  )
}

export default Preeloder
