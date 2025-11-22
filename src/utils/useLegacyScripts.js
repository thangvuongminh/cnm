import { useEffect } from 'react'

export default function useLegacyScripts(urls = []) {
  useEffect(() => {
    if (!urls || urls.length === 0) return
    let cancelled = false
    const inserted = []

    const load = (src) => new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = src
      s.async = false
      s.defer = true
      s.onload = () => resolve(s)
      s.onerror = reject
      document.body.appendChild(s)
      inserted.push(s)
    })

    ;(async () => {
      try {
        for (const u of urls) {
          if (cancelled) return
          await load(u)
        }
      } catch (e) {
        console.warn('Legacy script failed:', e)
      }
    })()

    return () => {
      cancelled = true
      // Optionally clean up: inserted.forEach(el => el.remove())
    }
  }, [JSON.stringify(urls)])
}
