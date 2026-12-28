import { useEffect } from 'react'

/** Keeps the title, description, and canonical address right while moving between pages. */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    if (description) document.querySelector('meta[name="description"]').content = description
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(location.pathname, canonical.href).href
  }, [title, description])
}
