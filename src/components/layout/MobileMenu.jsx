import { ListIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Wordmark } from '@/components/brand/Wordmark'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { navigation } from '@/data/navigation'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const iconButton =
  'grid size-11 place-items-center transition-colors duration-200 hover:text-accent-text active:text-muted'

/**
 * Full-screen menu on a native modal dialog: the browser keeps focus inside,
 * closes it on Esc, and returns focus to the button.
 */
export function MobileMenu({ active }) {
  const dialog = useRef(null)
  const wide = useMediaQuery('(min-width: 48rem)')
  const close = () => dialog.current.close()

  // Rotating to a wide layout hides the button, so don't leave the menu open.
  useEffect(() => {
    if (wide) dialog.current.close()
  }, [wide])

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
        className={`${iconButton} md:hidden`}
      >
        <ListIcon size={24} aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-surface text-text"
      >
        <div className="wrap flex min-h-full flex-col">
          <div className="flex h-(--header-height) shrink-0 items-center justify-between">
            <Wordmark className="text-2xl" />
            <button type="button" aria-label="Close menu" onClick={close} className={`${iconButton} -mr-2.5`}>
              <XIcon size={24} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu" className="my-auto py-8">
            <ul>
              {navigation.map((item) => (
                <li key={item.section} className="border-b border-line">
                  <Link
                    to={item.to}
                    onClick={close}
                    aria-current={active === item.section ? 'true' : undefined}
                    className="type-display flex py-5 transition-colors duration-200 active:text-accent-text aria-[current]:text-accent-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks className="pb-6" />
        </div>
      </dialog>
    </>
  )
}
