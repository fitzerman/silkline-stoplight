import {
  StoplightColor,
  useStoplightCycle,
} from 'hooks/useStoplightCycle'

const DEFAULT_COLORS: Record<StoplightColor, string> = {
  [StoplightColor.Red]: '#ef4444',
  [StoplightColor.Yellow]: '#eab308',
  [StoplightColor.Green]: '#22c55e',
}

export type StoplightProps = {
  greenDurationMs?: number
  yellowDurationMs?: number
  redDurationMs?: number
  initialColor?: StoplightColor
  colors?: Record<StoplightColor, string>
  className?: string
}

type LightProps = {
  color: string
  on: boolean
}

export function Stoplight({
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

  return (
    <div
      role="img"
      aria-label={`Stoplight: ${activeColor} light on`}
      className={`flex flex-col items-center gap-3 rounded-3xl bg-neutral-900 p-4 shadow-xl ${className}`}
    >
      <Light
        color={colors[StoplightColor.Red]}
        on={activeColor === StoplightColor.Red}
      />
      <Light
        color={colors[StoplightColor.Yellow]}
        on={activeColor === StoplightColor.Yellow}
      />
      <Light
        color={colors[StoplightColor.Green]}
        on={activeColor === StoplightColor.Green}
      />
    </div>
  )
}

function Light({ color, on }: LightProps) {
  return (
    <div
      className="size-16 rounded-full transition-opacity duration-200"
      style={{
        backgroundColor: color,
        opacity: on ? 1 : 0.2,
        boxShadow: on ? `0 0 24px ${color}` : 'none',
      }}
      aria-hidden
    />
  )
}
