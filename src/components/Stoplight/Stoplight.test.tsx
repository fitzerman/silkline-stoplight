import { render, screen } from '@testing-library/react'
import { Stoplight } from 'components/Stoplight'
import {
  DEFAULT_COLORS,
  stoplightSizeClasses,
  StoplightSize,
} from 'components/Stoplight/stoplight.config'
import { StoplightColor } from 'hooks/useStoplightCycle'

describe('Stoplight', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('renders with role img and aria-label for the active color', () => {
    render(
      <Stoplight
        initialColor={StoplightColor.Yellow}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    expect(
      screen.getByRole('img', { name: 'Stoplight: yellow light on' }),
    ).toBeInTheDocument()
  })

  it('renders three aria-hidden lights', () => {
    render(
      <Stoplight
        initialColor={StoplightColor.Green}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    const lights = screen.getByRole('img').querySelectorAll('[aria-hidden]')
    expect(lights).toHaveLength(3)
  })

  it('applies Md size classes by default', () => {
    render(
      <Stoplight
        initialColor={StoplightColor.Green}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    const root = screen.getByRole('img')
    const md = stoplightSizeClasses[StoplightSize.Md]

    for (const token of md.root.split(' ')) {
      expect(root).toHaveClass(token)
    }

    const lights = root.querySelectorAll('[aria-hidden]')
    lights.forEach((light) => {
      for (const token of md.light.split(' ')) {
        expect(light).toHaveClass(token)
      }
    })
  })

  it('applies Xl size classes when size is Xl', () => {
    render(
      <Stoplight
        size={StoplightSize.Xl}
        initialColor={StoplightColor.Green}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    const root = screen.getByRole('img')
    const xl = stoplightSizeClasses[StoplightSize.Xl]

    for (const token of xl.root.split(' ')) {
      expect(root).toHaveClass(token)
    }

    const lights = root.querySelectorAll('[aria-hidden]')
    lights.forEach((light) => {
      for (const token of xl.light.split(' ')) {
        expect(light).toHaveClass(token)
      }
    })
  })

  it('applies custom colors to lights', () => {
    const colors = {
      [StoplightColor.Red]: '#111111',
      [StoplightColor.Yellow]: '#222222',
      [StoplightColor.Green]: '#333333',
    }

    render(
      <Stoplight
        colors={colors}
        initialColor={StoplightColor.Green}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    const lights = screen.getByRole('img').querySelectorAll('[aria-hidden]')
    expect(lights[0]).toHaveStyle({ backgroundColor: colors[StoplightColor.Red] })
    expect(lights[1]).toHaveStyle({
      backgroundColor: colors[StoplightColor.Yellow],
    })
    expect(lights[2]).toHaveStyle({
      backgroundColor: colors[StoplightColor.Green],
    })
  })

  it('merges custom className onto the root', () => {
    render(
      <Stoplight
        className="custom-stoplight"
        initialColor={StoplightColor.Green}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    expect(screen.getByRole('img')).toHaveClass('custom-stoplight')
  })

  it('lights only the active color with full opacity and glow', () => {
    render(
      <Stoplight
        initialColor={StoplightColor.Red}
        greenDurationMs={60_000}
        yellowDurationMs={60_000}
        redDurationMs={60_000}
      />,
    )

    const glow = stoplightSizeClasses[StoplightSize.Md].glow
    const lights = screen.getByRole('img').querySelectorAll('[aria-hidden]')
    const [red, yellow, green] = lights

    expect(red).toHaveStyle({
      opacity: '1',
      boxShadow: `0 0 ${glow} ${DEFAULT_COLORS[StoplightColor.Red]}`,
    })
    expect(yellow).toHaveStyle({ opacity: '0.2', boxShadow: 'none' })
    expect(green).toHaveStyle({ opacity: '0.2', boxShadow: 'none' })
  })
})
