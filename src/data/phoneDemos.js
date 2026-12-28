import { projectImage } from '@/lib/images'

/**
 * What the phones of Kasatune and QRSAR do when they are tapped. All positions are
 * [left, top, width, height] in pixels of the screenshot, mobile.png; replacing the
 * screenshot means measuring them again.
 */
const tile = (left, top) => ({
  tile: [left, top, 191, 54],
  cover: [left, top, 54, 54],
  name: [left + 62, top + 11, 128, 17],
  text: [left + 62, top + 10, 128, 36],
})

export const kasatuneDemo = {
  hint: 'Tap a song to play it',
  // `color` fills the player bar. The beats are for the sequencer: kick, melody, snare, hi-hat.
  songs: [
    { title: 'LaguGua', ...tile(10, 134), name: [72, 152, 128, 19], color: '#32364c', tempo: 104, beat: ['x---x---', 'x-xx-x-x', '--x---x-', 'xxxxxxxx'] },
    // The song that is on in the screenshot: its name is orange there, and its clean cover is in the bar.
    {
      title: 'Pulk / Pull Revolving Doors',
      ...tile(209, 134),
      cover: [14, 806, 36, 36],
      text: [64, 808, 180, 36],
      current: true,
      color: '#661d1a',
      tempo: 92,
      beat: ['x--x--x-', '-x--x--x', '--x---xx', 'x-x-xxx-'],
    },
    { title: 'UKNO', ...tile(10, 195), color: '#223e46', tempo: 118, beat: ['x---x-x-', 'x--x--x-', '--x---x-', '-x-x-x-x'] },
    { title: 'Akhir Zaman', ...tile(209, 195), color: '#423422', tempo: 88, beat: ['x-----x-', 'xx--x-x-', '--x---x-', 'x-x-x-x-'] },
    { title: 'Akuma no Ko', ...tile(10, 257), color: '#2e322a', tempo: 126, beat: ['x-x-x-x-', 'x-x-xx-x', '--x---x-', 'xx-xxx-x'] },
    { title: 'KING MOKONDO', ...tile(209, 257), color: '#483c2a', tempo: 98, beat: ['x--xx---', '--xx--xx', '--x---x-', 'x-xxx-xx'] },
    { title: 'Agak Laen', ...tile(10, 318), color: '#143e5c', tempo: 110, beat: ['xx--x---', 'x---xxx-', '--x--xx-', 'x-x-x-xx'] },
    { title: 'Stuck', button: [29, 528, 84, 42], cover: [45, 735, 42, 42], text: [98, 737, 128, 36], color: '#363038', tempo: 82, beat: ['x---x---', 'x-x-x--x', '--x---x-', 'x---x---'] },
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
