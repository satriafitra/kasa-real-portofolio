// Outlines of Archivo at wdth 125 / wght 800, the same letters as the wordmark.
export const letters = {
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
    path: 'M551 220L551 212Q551 191 533 175Q515 158 481 149Q446 139 397 139Q338 139 300 147Q262 154 244 167Q226 179 226 195Q226 215 249 227Q272 238 311 245Q350 252 399 258Q447 264 500 272Q552 280 601 294Q649 308 688 332Q727 355 750 392Q773 428 773 481Q773 564 725 615Q677 666 594 689Q510 712 402 712Q318 712 245 702Q172 692 117 667Q62 642 31 597Q0 552 0 483Q0 481 0 478Q0 475 1 472L201 472Q200 476 200 480Q199 484 199 489Q199 520 223 538Q246 555 288 562Q330 569 387 569Q410 569 435 568Q459 566 482 563Q505 559 524 552Q542 545 553 535Q563 524 563 508Q563 487 541 475Q518 462 479 455Q439 447 391 441Q342 435 290 427Q238 418 189 404Q140 389 101 365Q62 341 39 303Q16 265 16 211Q16 156 44 117Q71 77 121 51Q171 25 239 13Q307 0 387 0Q469 0 536 13Q602 26 650 52Q697 77 723 116Q748 154 748 206L748 220Z',
  },
}

/**
 * The logo: a K whose arm turns into its leg as one S-shaped stroke. Same units and cap
 * height as the letters above, in two overlapping parts, so the K and the S of the
 * wordmark can each become their own half (features/hero/brandFlight.js).
 */
export const mark = {
  size: [722, 688],
  K: 'M0 688V0H158V255C234 186 392 138 482 0H722C640 179 413 206 323 282L605 372L495 447L316 406L158 365V688Z',
  S: 'M722 0C640 179 413 206 323 282C482 303 716 330 716 509C716 633 619 688 495 688C385 688 323 654 282 592L399 509C420 544 454 557 488 557C550 557 564 502 516 475C427 427 261 440 158 365V255C234 186 392 138 482 0Z',
}

/** Corners that belong together: each point of the letter goes to the point next to it in the mark. */
export const markCorners = {
  K: {
    letter: [[0, 688], [0, 0], [203, 0], [203, 334], [577, 0], [834, 0], [520, 284], [841, 688], [589, 688], [370, 406], [203, 541], [203, 688]],
    mark: [[0, 688], [0, 0], [158, 0], [158, 255], [482, 0], [722, 0], [323, 282], [605, 372], [495, 447], [316, 406], [158, 365], [158, 688]],
  },
  // From the inner corner of the top end, down the right side, and back up the left.
  S: {
    letter: [[551, 220], [226, 195], [773, 481], [402, 712], [0, 472], [201, 472], [387, 569], [563, 508], [16, 211], [387, 0], [748, 220]],
    mark: [[722, 0], [323, 282], [716, 509], [495, 688], [282, 592], [399, 509], [488, 557], [540, 509], [158, 344], [158, 255], [482, 0]],
  },
}

/** Where each letter of KASA starts when the wordmark is set in type, from the left of the K. */
export const wordmarkOffsets = { A1: 821, S: 1789, A2: 2621 }
/** The room the font leaves before the K and above the letters. */
export const wordmarkInset = { left: 85, top: 46 }
