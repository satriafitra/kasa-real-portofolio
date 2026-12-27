import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
    if (description) document.querySelector('meta[name="description"]').content = description
  }, [title, description])
}
