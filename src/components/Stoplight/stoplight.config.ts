import { StoplightColor } from 'hooks/useStoplightCycle'
import type { StoplightSizeClasses } from './stoplight.types'

export enum StoplightSize {
  Xs = 'xs',
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Xl = 'xl',
}

export const DEFAULT_COLORS: Record<StoplightColor, string> = {
  [StoplightColor.Red]: '#ef4444',
  [StoplightColor.Yellow]: '#eab308',
  [StoplightColor.Green]: '#22c55e',
}

export const stoplightSizeClasses: Record<StoplightSize, StoplightSizeClasses> = {
  [StoplightSize.Xs]: {
    root: 'gap-1 p-1.5 rounded-md',
    light: 'size-6',
    glow: 'calc(var(--spacing) * 2)',
  },
  [StoplightSize.Sm]: {
    root: 'gap-2 p-2.5 rounded-lg',
    light: 'size-10',
    glow: 'calc(var(--spacing) * 3.5)',
  },
  [StoplightSize.Md]: {
    root: 'gap-3 p-4 rounded-xl',
    light: 'size-16',
    glow: 'calc(var(--spacing) * 6)',
  },
  [StoplightSize.Lg]: {
    root: 'gap-4 p-5 rounded-2xl',
    light: 'size-24',
    glow: 'calc(var(--spacing) * 9)',
  },
  [StoplightSize.Xl]: {
    root: 'gap-5 p-7 rounded-3xl',
    light: 'size-32',
    glow: 'calc(var(--spacing) * 12)',
  },
}
