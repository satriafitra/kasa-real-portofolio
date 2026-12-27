import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const previous = useRef(pathname)

  // After moving to another page, keyboard and screen reader users start at its content.
  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    main.current.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <SkipLink />
      <Header />
      <main ref={main} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
