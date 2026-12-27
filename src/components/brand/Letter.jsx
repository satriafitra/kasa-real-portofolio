import { cn } from '@/lib/cn'

// Outlines of Archivo at wdth 125 / wght 800, the same letters as the wordmark.
const letters = {
  K: {
    size: [841, 688],
    path: 'M0 688L0 0L203 0L203 334L577 0L834 0L520 284L841 688L589 688L370 406L203 541L203 688Z',
  },
  A: {
    size: [903, 688],
    path: 'M0 688L338 0L565 0L903 688L682 688L630 578L262 578L210 688ZM330 429L562 429L500 289Q496 280 489 263Q482 245 474 226Q466 206 460 190Q454 173 450 165L443 165Q436 183 426 207Q416 231 408 253Q399 275 392 289Z',
  },
  S: {
    size: [773, 712],
    path: 'M402 712Q318 712 245 702Q172 692 117 667Q62 642 31 597Q0 552 0 483Q0 481 0 478Q0 475 1 472L201 472Q200 476 200 480Q199 484 199 489Q199 520 223 538Q246 555 288 562Q330 569 387 569Q410 569 435 568Q459 566 482 563Q505 559 524 552Q542 545 553 535Q563 524 563 508Q563 487 541 475Q518 462 479 455Q439 447 391 441Q342 435 290 427Q238 418 189 404Q140 389 101 365Q62 341 39 303Q16 265 16 211Q16 156 44 117Q71 77 121 51Q171 25 239 13Q307 0 387 0Q469 0 536 13Q602 26 650 52Q697 77 723 116Q748 154 748 206L748 220L551 220L551 212Q551 191 533 175Q515 158 481 149Q446 139 397 139Q338 139 300 147Q262 154 244 167Q226 179 226 195Q226 215 249 227Q272 238 311 245Q350 252 399 258Q447 264 500 272Q552 280 601 294Q649 308 688 332Q727 355 750 392Q773 428 773 481Q773 564 725 615Q677 666 594 689Q510 712 402 712Z',
  },
}

/** Clip shapes used by <Letter flow>. Rendered once, in Layout. */
export function LetterShapes() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        {Object.entries(letters).map(([name, { size, path }]) => (
          <clipPath key={name} id={`letter-${name}`} clipPathUnits="objectBoundingBox">
            <path d={path} transform={`scale(${1 / size[0]} ${1 / size[1]})`} />
          </clipPath>
        ))}
      </defs>
    </svg>
  )
}

/**
 * One giant letter of the wordmark as an abstract background shape. Give it a width
 * and a position. `flow` fills it with the moving orange gradient.
 */
export function Letter({ name, flow = false, className, ...props }) {
  const { size, path } = letters[name]
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{ aspectRatio: `${size[0]} / ${size[1]}` }}
      {...props}
    >
      {flow ? (
        <div className="absolute inset-0" style={{ clipPath: `url(#letter-${name})` }}>
          <div className="flow" />
        </div>
      ) : (
        <svg viewBox={`0 0 ${size[0]} ${size[1]}`} className="block size-full fill-shape">
          <path d={path} />
        </svg>
      )}
    </div>
  )
}
