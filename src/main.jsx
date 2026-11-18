import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import '@fontsource-variable/schibsted-grotesk'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// ---- Basketball loading screen (markup and styles are in index.html) ----
// Stays up until the fonts and the home photo are ready, for at least a short
// moment so the bounce reads, and never longer than MAX_WAIT.
const MIN_SHOW = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1100
const MAX_WAIT = 4000
const started = performance.now()

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const heroImageReady = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => {
      const img = document.querySelector('.hero__photo')
      if (!img || img.complete) return resolve()
      img.addEventListener('load', resolve, { once: true })
      img.addEventListener('error', resolve, { once: true })
    })
  })

Promise.race([Promise.all([document.fonts.ready, heroImageReady()]), wait(MAX_WAIT)])
  .then(() => wait(Math.max(0, MIN_SHOW - (performance.now() - started))))
  .then(() => {
    const loader = document.getElementById('loader')
    document.documentElement.classList.remove('is-loading')
    window.dispatchEvent(new Event('loader:done'))
    if (!loader) return
    loader.classList.add('is-done')
    setTimeout(() => loader.remove(), 700)
  })
