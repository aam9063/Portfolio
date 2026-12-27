export type Plot = { id: string; name: string; at: number }

export type City = {
  /** Month of the year, with decimals: 0 is 1 January and 12 the end of December. */
  setDay(day: number): void
  zoom(factor: number): void
  offset(x: number, y: number): void
  swing(angle: number): void
  focus(id: string): void
  home(): void
  project(plot: Plot): [number, number]
}

export function createCity(
  canvas: HTMLCanvasElement,
  projects: Plot[],
  options: {
    still?: boolean
    onHover?(plot: Plot | null): void
    onPick(id: string | null): void
    onFrame?(dt: number): void
  }
): City
