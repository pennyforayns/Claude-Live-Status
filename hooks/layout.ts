// How the panel's height is shared out, so that all of it shows without scrolling where that is possible.

// A row of the pane, in pixels, on the small side: rather a little room to spare than a scroll bar.
const ROW = 18
/** The room between two cards. */
export const GAP = 8

/** The height of the pane in pixels; without end where the surface does not say. */
export const roomOf = (rows: number | undefined): number => (rows && rows > 0 ? rows * ROW : Infinity)

/**
 * Which of the road map's tellings fits the room the other cards leave. `ways` are the heights it can have, the fullest
 * first; where none fits, it is the shortest.
 */
export const fullest = (room: number, ways: number[]): number => {
  const way = ways.findIndex(height => height <= room)
  return way < 0 ? Math.max(0, ways.length - 1) : way
}
