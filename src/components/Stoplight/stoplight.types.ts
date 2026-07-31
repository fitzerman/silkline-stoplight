import type { StoplightSize } from './stoplight.config'
import type { StoplightColor } from 'hooks/useStoplightCycle'

export type StoplightProps = {
  size?: StoplightSize
  greenDurationMs?: number
  yellowDurationMs?: number
  redDurationMs?: number
  initialColor?: StoplightColor
  colors?: Record<StoplightColor, string>
  className?: string
}

export type LightProps = {
  color: string
  on: boolean
  lightClassName: string
  glow: string
}

export type StoplightSizeClasses = {
  root: string
  light: string
  glow: string
}
