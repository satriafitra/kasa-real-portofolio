import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { Button } from './Button'

function selectText(element) {
  const range = document.createRange()
  range.selectNodeContents(element)
  const selection = getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
}

/** Copies `text`. If the browser refuses, it selects `targetRef` so it can be copied by hand. */
export function CopyButton({ text, label, targetRef }) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      selectText(targetRef.current)
      setStatus('failed')
    }
  }

  const Icon = status === 'copied' ? CheckIcon : CopyIcon

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button onClick={copy} className="min-w-40">
        <Icon size={20} aria-hidden="true" />
        {status === 'copied' ? 'Copied' : label}
      </Button>
      <p aria-live="polite" className="type-data">
        {status === 'copied' && <span className="sr-only">Email address copied</span>}
        {status === 'failed' && "Couldn’t copy it. The address is selected, so you can copy it yourself."}
      </p>
    </div>
  )
}
