/** Pixels of the screenshot, at the size the phone has now. TurningDevice sets --px. */
export const px = (value) => `calc(${value} * var(--px))`

export const box = ([left, top, width, height]) => ({
  left: px(left),
  top: px(top),
  width: px(width),
  height: px(height),
})
