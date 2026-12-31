import { projectImage } from '@/lib/images'

/**
 * What the phones of Kasatune and QRSAR do when they are tapped. All positions are
 * [left, top, width, height] in pixels of the screenshot, mobile.png; replacing the
 * screenshot means measuring them again.
 */

/**
 * A song in Kasatune: its player without the parts that move, and its record. A title of
 * two lines leaves less height for the record.
 */
const song = (index, title, color, ink, height, tempo, beat) => ({
  title,
  color,
  ink,
  platter: [0, 180, 1170, height],
  tempo,
  beat,
  screen: projectImage(`kasatune/deck/screen-${index}.png`, { alt: '', size: [1170, 2532] }).src,
  record: projectImage(`kasatune/deck/record-${index}.jpg`, { alt: '', size: [800, 800] }).src,
  // The covers of the next songs, as they are in the screenshot. The first song has none.
  cover: index ? [72 + (index - 1) * 174, 2193, 156, 156] : null,
})

export const kasatuneDemo = {
  hint: 'Press play, or pick a cover',
  platter: [0, 180, 1170, 1311],
  // Inside the platter.
  record: [-192, 80, 1280, 1280],
  arm: [0, 16, 1170, 1280],
  progress: [72, 1857, 1026],
  buttons: { previous: [262, 1971, 144, 144], play: [495, 1953, 180, 180], next: [763, 1971, 144, 144] },
  // The beats are for the sequencer: kick, melody, snare, hi-hat.
  songs: [
    song(0, 'Teh Hijau', '#a9a538', '#000', 1311, 104, ['x---x---', 'x-xx-x-x', '--x---x-', 'xxxxxxxx']),
    song(1, 'Mata Ke Hati', '#245792', '#fff', 1285, 88, ['x-----x-', 'xx--x-x-', '--x---x-', 'x-x-x-x-']),
    song(2, 'Foto kita blur', '#c7885c', '#000', 1344, 98, ['x--xx---', '--xx--xx', '--x---x-', 'x-xxx-xx']),
    song(3, 'Hingga Ujung Waktu', '#85433b', '#fff', 1246, 82, ['x---x---', 'x-x-x--x', '--x---x-', 'x---x---']),
    song(4, 'Satu-Satunya', '#c38b79', '#000', 1344, 110, ['xx--x---', 'x---xxx-', '--x--xx-', 'x-x-x-xx']),
    song(5, 'Anganku Anganmu', '#292929', '#fff', 1246, 126, ['x-x-x-x-', 'x-x-xx-x', '--x---x-', 'xx-xxx-x']),
    song(6, 'Kita', '#705332', '#fff', 1311, 118, ['x---x-x-', 'x--x--x-', '--x---x-', '-x-x-x-x']),
  ],
}

export const qrsarDemo = {
  hint: 'Tap the map to explore it',
  hintOpen: 'Drag the map, or tap a marker to zoom in.',
  hintCall: '115 is the emergency number of Basarnas. Nothing is dialed from here.',
  // OpenStreetMap at zoom 5, the map the site itself uses.
  map: projectImage('qrsar/map.png', { alt: '', size: [1536, 1024] }),
  window: [11, 128, 398, 408],
  scale: 0.6775, // pixels of the screenshot per pixel of the map
  start: [636, 524], // the point of the map in the middle of the screenshot
  // Parts of the screenshot that stay on top of the map.
  cards: [
    [24, 131, 77, 89],
    [103, 131, 75, 89],
  ],
  call: [318, 731, 54, 54],
  // Where the markers are on the screenshots, in pixels of the map. No counts: those change daily.
  pins: [
    { near: 'the Riau Islands', at: [381, 372], color: '#d9b310' },
    { near: 'Medan', at: [220, 455], color: '#e2571e' },
    { near: 'West Sumatra', at: [245, 539], color: '#a8620f', drop: true },
    { near: 'Pontianak', at: [441, 550], color: '#a21a9a', drop: true },
    { near: 'Jakarta', at: [396, 644], color: '#e2571e' },
    { near: 'Malang', at: [520, 688], color: '#e2571e' },
    { near: 'Kendari', at: [740, 582], color: '#e2571e' },
    { near: 'Kupang', at: [768, 736], color: '#a8620f', drop: true },
    { near: 'Papua', at: [1032, 595], color: '#a8620f', drop: true },
  ],
}
