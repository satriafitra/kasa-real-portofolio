import { useId } from 'react'

const INK = '#2b1d16'
const WHITE = '#fffaf4'
const SHADE = '#ecdccd'
const ORANGE = '#f58a2b'
const PINK = '#ff9d84'

const body = 'M34 41C46 34 78 35 92 40C103 45 103 62 92 67C76 72 48 72 36 69C21 64 22 47 34 41Z'
const curl = 'M24 92C10 92 12 50 62 50C104 50 122 92 104 92Z'
const outline = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

// A thick stroke over a thicker dark one gives the tail the same outline as the body.
function Tail({ path, tip }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke={INK} strokeWidth="13" />
      <path d={path} stroke={WHITE} strokeWidth="8" />
      <path d={tip} stroke={ORANGE} strokeWidth="8" />
    </g>
  )
}

function Leg({ x, beat, far }) {
  return (
    <path
      className="cat-leg"
      data-beat={beat}
      style={{ transformOrigin: `${x + 5}px 62px` }}
      d={`M${x} 58h11v25h3q4 1 4 5t-4 4H${x + 2}q-3 0-3-4Z`}
      fill={far ? SHADE : WHITE}
      {...outline}
    />
  )
}

function Head({ asleep, clip }) {
  return (
    <>
      <path d="M90 28L89 7L104 17ZM109 16L122 6L123 28Z" fill={WHITE} {...outline} />
      <path d="M90 28L89 7L104 17Z" fill={ORANGE} {...outline} />
      <path d="M93 20l-.6-7 5.5 3.6ZM114 16l5-4 .4 8Z" fill={PINK} />
      <ellipse cx="106" cy="34" rx="20" ry="17.5" fill={WHITE} {...outline} />
      <path d="M84 12h23c-1 12-5 21-23 22Z" fill={ORANGE} clipPath={`url(#${clip})`} />
      {asleep ? (
        <path d="M96 35q4 4 8 0M111 35q4 4 8 0" fill="none" {...outline} />
      ) : (
        <g className="cat-eyes" fill={INK}>
          <ellipse cx="101" cy="34" rx="2.8" ry="3.8" />
          <ellipse cx="115" cy="34" rx="2.8" ry="3.8" />
        </g>
      )}
      <path d="M106 39.5h5l-2.5 3Z" fill={PINK} {...outline} strokeWidth="1.2" />
      <path d="M108.5 43q-2.5 3.5-5.5 1.5M108.5 43q2.5 3.5 5.5 1.5" fill="none" {...outline} strokeWidth="1.6" />
      <path d="M92 40l-10-2M92 43l-9 2M121 40l10-2M121 43l9 2" fill="none" {...outline} strokeWidth="1.3" />
    </>
  )
}

/** A white and orange cat, seen from the side and facing right. Its feet are at y = 92. */
export function CatDrawing({ asleep }) {
  const id = useId()
  const clips = { body: `${id}-body`, curl: `${id}-curl`, head: `${id}-head` }

  return (
    <svg viewBox="0 0 140 96" aria-hidden="true" className="block w-full overflow-visible">
      <defs>
        <clipPath id={clips.body}>
          <path d={body} />
        </clipPath>
        <clipPath id={clips.curl}>
          <path d={curl} />
        </clipPath>
        <clipPath id={clips.head}>
          <ellipse cx="106" cy="34" rx="18.8" ry="16.3" />
        </clipPath>
      </defs>

      {asleep ? (
        <>
          <g className="cat-breath">
            <path d={curl} fill={WHITE} {...outline} />
            <path
              d="M36 44h32c2 16-8 24-20 23S32 56 36 44ZM10 74c14-2 20 6 18 20H8Z"
              fill={ORANGE}
              clipPath={`url(#${clips.curl})`}
            />
          </g>
          <g transform="translate(-14 41)">
            <Head asleep clip={clips.head} />
          </g>
          <Tail path="M22 84C32 90 50 88 70 87" tip="M58 87.5L70 87" />
          <g className="cat-zzz fill-text font-bold" fontSize="15">
            <text x="112" y="42">z</text>
            <text x="121" y="30" fontSize="19">z</text>
            <text x="132" y="15" fontSize="24">z</text>
          </g>
        </>
      ) : (
        <>
          <g className="cat-tail">
            <Tail path="M32 52C14 52 8 36 17 18" tip="M12.5 30Q13 25 17 18" />
          </g>
          <Leg x={43} beat="b" far />
          <Leg x={88} beat="a" far />
          <Leg x={31} beat="a" />
          <Leg x={77} beat="b" />
          <path d={body} fill={WHITE} {...outline} />
          <path
            d="M44 30h28c4 14-4 20-14 20S42 44 44 30ZM18 40h15c6 8 4 18-4 24H16Z"
            fill={ORANGE}
            clipPath={`url(#${clips.body})`}
          />
          <g className="cat-head">
            <Head clip={clips.head} />
          </g>
        </>
      )}
    </svg>
  )
}
