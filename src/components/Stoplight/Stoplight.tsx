import {
  DEFAULT_COLORS,
  stoplightSizeClasses,
  StoplightSize,
} from './stoplight.config'
import type { LightProps, StoplightProps } from './stoplight.types'
import {
  StoplightColor,
  useStoplightCycle,
} from 'hooks/useStoplightCycle'

export function Stoplight({
  size = StoplightSize.Md,
  greenDurationMs,
  yellowDurationMs,
  redDurationMs,
  initialColor,
  colors = DEFAULT_COLORS,
  className = '',
}: StoplightProps) {
  const activeColor = useStoplightCycle({
    greenDurationMs,
    yellowDurationMs,
    redDurationMs,
    initialColor,
  })

  const sizeClasses = stoplightSizeClasses[size]

  return (
    <div
      role="img"
      aria-label={`Stoplight: ${activeColor} light on`}
      className={`flex flex-col items-center bg-neutral-900 shadow-xl ${sizeClasses.root} ${className}`}
    >
      <Light
        color={colors[StoplightColor.Red]}
        on={activeColor === StoplightColor.Red}
        lightClassName={sizeClasses.light}
        glow={sizeClasses.glow}
      />
      <Light
        color={colors[StoplightColor.Yellow]}
        on={activeColor === StoplightColor.Yellow}
        lightClassName={sizeClasses.light}
        glow={sizeClasses.glow}
      />
      <Light
        color={colors[StoplightColor.Green]}
        on={activeColor === StoplightColor.Green}
        lightClassName={sizeClasses.light}
        glow={sizeClasses.glow}
      />
    </div>
  )
}

function Light({ color, on, lightClassName, glow }: LightProps) {
  return (
    <div
      className={`rounded-full transition-opacity duration-200 ${lightClassName}`}
      style={{
        backgroundColor: color,
        opacity: on ? 1 : 0.2,
        boxShadow: on ? `0 0 ${glow} ${color}` : 'none',
      }}
      aria-hidden
    />
  )
}
