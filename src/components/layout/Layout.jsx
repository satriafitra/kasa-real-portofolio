import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router'
import { LetterShapes } from '@/components/brand/Letter'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

// Every freshly opened page has the key "default". Adding the address keeps a new link
// such as /#contact from landing at the position of an earlier visit.
const scrollKey = ({ key, pathname, hash }) => (key === 'default' ? pathname + hash : key)

export function Layout() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const main = useRef(null)
  const previous = useRef(pathname)

  // After moving to another page, keyboard and screen reader users start at its content.
  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    main.current.focus({ preventScroll: true })
  }, [pathname])

  // Going back to an address like /#work, the browser jumps to the section right after
  // ScrollRestoration has returned to the old position. Put that position back.
  useLayoutEffect(() => {
    if (navigationType !== 'POP' || !hash) return
    const restored = scrollY
    const frame = requestAnimationFrame(() => scrollTo(0, restored))
    return () => cancelAnimationFrame(frame)
  }, [navigationType, hash, key])

  return (
    <>
      <SkipLink />
      <LetterShapes />
      <Header />
      <main ref={main} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
