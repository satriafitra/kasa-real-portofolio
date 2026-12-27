export const contactScene = { surface: '#FF5722', ink: '#212121', tone: 'accent' }

/** Props that switch an element to a scene's own colors (see tokens.css). */
export function sceneProps({ surface, ink, tone }) {
  return { 'data-tone': tone, style: { '--scene-surface': surface, '--scene-ink': ink } }
}
