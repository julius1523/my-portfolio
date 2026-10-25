import colors from 'tailwindcss/colors'

type Shades = Record<string, string>
type Palette = Record<string, Shades | string>

const custom: Record<string, Shades> = {
  cobalt: { 500: 'oklch(57.8% 0.228 260.725)' }
}

const palette = colors as unknown as Palette

export function resolveColor(name: string, shade = 500): string {
  const key = String(shade)

  const fromCustom = custom[name]?.[key]
  if (fromCustom) return fromCustom

  const entry = palette[name]
  if (entry && typeof entry === 'object' && entry[key]) return entry[key]

  return '#888888'
}
