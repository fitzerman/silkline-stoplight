import { useEffect, useState } from 'react'

export enum StoplightColor {
  Red = 'red',
  Yellow = 'yellow',
  Green = 'green',
}

const NEXT_COLOR: Record<StoplightColor, StoplightColor> = {
  [StoplightColor.Green]: StoplightColor.Yellow,
  [StoplightColor.Yellow]: StoplightColor.Red,
  [StoplightColor.Red]: StoplightColor.Green,
}

type UseStoplightCycleOptions = {
  greenDurationMs?: number
  yellowDurationMs?: number
  redDurationMs?: number
  initialColor?: StoplightColor
}

export function useStoplightCycle({
  greenDurationMs = 5000,
  yellowDurationMs = 1000,
  redDurationMs = 2000,
  initialColor = StoplightColor.Green,
}: UseStoplightCycleOptions = {}) {
  const [activeColor, setActiveColor] = useState(initialColor)

  const durationMs =
    activeColor === StoplightColor.Green
      ? greenDurationMs
      : activeColor === StoplightColor.Yellow
        ? yellowDurationMs
        : redDurationMs

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveColor((color) => NEXT_COLOR[color])
    }, durationMs)

    return () => window.clearTimeout(timeoutId)
  }, [activeColor, durationMs])

  return activeColor
}
