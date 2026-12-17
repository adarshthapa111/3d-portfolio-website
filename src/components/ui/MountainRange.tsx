import { useId, useMemo } from 'react'
import { seeded } from '../../lib/random'

export interface RidgeLayer {
  /** Same seed, same skyline. */
  seed: number
  /** Where the foot of the ridge sits, in canvas units from the top (canvas is 1440 × height). */
  base: number
  /** How tall the tallest peak rises above `base`. */
  amplitude: number
  /** Rock colour (any CSS colour or var()). */
  color: string
  /** Colour above the snow line. Leave out for a bare ridge. */
  snow?: string
  /** How far the snow reaches down from the highest summit. */
  snowDepth?: number
  /** Sharp Himalayan summits added on top of the rolling ridge, at random places. */
  peaks?: number
  /**
   * Summits placed by hand instead (overrides `peaks`): `x` across the width
   * (0–1), `lift` how high (about 0.5–1.6), `reach` how wide (0–1).
   */
  summits?: Array<{ x: number; lift: number; reach?: number }>
  /** 0–1: higher is more jagged. */
  roughness?: number
  /**
   * -1 to 1: lean the range. Positive keeps the left low and lets the peaks
   * tower on the right (leave room for text on the left); negative mirrors it.
   */
  tilt?: number
}

interface MountainRangeProps {
  layers: RidgeLayer[]
  /** Canvas height; width is always 1440 and is cropped, never squashed, on narrow screens. */
  height?: number
  className?: string
}

export const WIDTH = 1440
export const SEGMENTS = 128

/** Midpoint displacement for the rolling ridge, then a few sharp summits on top. */
export function ridgeHeights(layer: RidgeLayer): number[] {
  const rand = seeded(layer.seed)
  const h = new Array<number>(SEGMENTS + 1).fill(0)
  h[0] = rand()
  h[SEGMENTS] = rand()
  const roughness = layer.roughness ?? 0.55
  for (let step = SEGMENTS, scale = 1; step > 1; step /= 2, scale *= roughness) {
    const half = step / 2
    for (let i = half; i < SEGMENTS; i += step) {
      h[i] = (h[i - half] + h[i + half]) / 2 + (rand() - 0.5) * scale
    }
  }
  const summits =
    layer.summits ??
    Array.from({ length: layer.peaks ?? 2 }, () => ({
      x: 0.08 + rand() * 0.84,
      reach: 0.05 + rand() * 0.07,
      lift: 0.55 + rand() * 0.6,
    }))
  for (const summit of summits) {
    const centre = summit.x * SEGMENTS
    const reach = (summit.reach ?? 0.07) * SEGMENTS
    for (let i = 0; i <= SEGMENTS; i++) {
      const d = Math.abs(i - centre) / reach
      if (d < 1) h[i] += summit.lift * Math.pow(1 - d, 1.5)
    }
  }
  const min = Math.min(...h)
  const max = Math.max(...h)
  const tilt = layer.tilt ?? 0
  return h.map((v, i) => {
    const t = i / SEGMENTS
    const ramp = tilt > 0 ? t : 1 - t
    return ((v - min) / (max - min || 1)) * (1 - Math.abs(tilt) * (1 - ramp))
  })
}

/**
 * Layered Himalayan ridges drawn as SVG. Each layer is generated from a seed,
 * with snow on whatever rises above its snow line. Give the front layer the
 * colour of the next section and the mountains flow straight into it.
 */
export function MountainRange({ layers, height = 320, className }: MountainRangeProps) {
  const uid = useId().replace(/:/g, '')

  const ridges = useMemo(
    () =>
      layers.map((layer) => {
        const ys = ridgeHeights(layer).map((v) => layer.base - v * layer.amplitude)
        const top = Math.min(...ys)
        let d = `M0 ${height}L0 ${ys[0].toFixed(1)}`
        ys.forEach((y, i) => {
          if (i > 0) d += `L${((i / SEGMENTS) * WIDTH).toFixed(1)} ${y.toFixed(1)}`
        })
        d += `L${WIDTH} ${height}Z`
        return { d, top }
      }),
    [layers, height],
  )

  return (
    <svg
      className={className}
      viewBox={`0 0 ${WIDTH} ${height}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {layers.map((layer, i) =>
          layer.snow ? (
            <linearGradient
              key={i}
              id={`${uid}-snow-${i}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={ridges[i].top}
              y2={ridges[i].top + (layer.snowDepth ?? 60)}
            >
              <stop offset="0" style={{ stopColor: layer.snow }} />
              <stop offset="0.3" style={{ stopColor: layer.snow }} />
              <stop offset="1" style={{ stopColor: layer.color }} />
            </linearGradient>
          ) : null,
        )}
      </defs>
      {layers.map((layer, i) => (
        <path key={i} d={ridges[i].d} style={{ fill: layer.snow ? `url(#${uid}-snow-${i})` : layer.color }} />
      ))}
    </svg>
  )
}
