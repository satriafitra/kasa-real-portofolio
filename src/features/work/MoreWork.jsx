import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Picture } from '@/components/ui/Picture'
import { moreWork } from '@/data/projects'

function Row({ item, onActivate }) {
  const facts = [item.role, item.year].filter(Boolean).join(', ')
  const Tag = item.url ? 'a' : 'div'
  const link = item.url && { href: item.url, target: '_blank', rel: 'noreferrer' }

  return (
    <li className="border-b border-line">
      <Tag
        {...link}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6 transition-colors duration-200 hover:text-accent-text"
      >
        <span className="type-display inline-flex items-center gap-3">
          {item.name}
          {item.url && <ArrowUpRightIcon size={24} aria-hidden="true" />}
        </span>
        {facts && <span className="type-data text-muted">{facts}</span>}
        {item.summary && <span className="type-body w-full text-muted">{item.summary}</span>}
        {item.url && <span className="sr-only">(opens in a new tab)</span>}
      </Tag>
      {/* Touch screens have no hover, so the image sits under the name. */}
      {item.image && (
        <div className="pb-6 lg:hidden">
          <Picture image={item.image} sizes="100vw" />
        </div>
      )}
    </li>
  )
}

export function MoreWork() {
  const [active, setActive] = useState(0)
  if (!moreWork.length) return null
  const preview = moreWork[active].image

  return (
    <section aria-labelledby="more-title" className="wrap py-24 lg:py-36">
      <h2 id="more-title" className="type-heading">
        More work
      </h2>
      <div className="grid-12 mt-8">
        <ul className="col-span-12 border-t border-line lg:col-span-7">
          {moreWork.map((item, index) => (
            <Row key={item.name} item={item} onActivate={() => setActive(index)} />
          ))}
        </ul>
        <div aria-hidden="true" className="col-span-4 col-start-9 hidden lg:block">
          {preview && (
            <div className="sticky top-24">
              <Picture key={preview.file} image={preview} sizes="33vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
