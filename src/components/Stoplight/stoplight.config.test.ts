import { StoplightColor } from 'hooks/useStoplightCycle'
import {
  DEFAULT_COLORS,
  stoplightSizeClasses,
  StoplightSize,
} from './stoplight.config'

describe('stoplight.config', () => {
  it('defines default colors for red, yellow, and green', () => {
    expect(DEFAULT_COLORS[StoplightColor.Red]).toBeTruthy()
    expect(DEFAULT_COLORS[StoplightColor.Yellow]).toBeTruthy()
    expect(DEFAULT_COLORS[StoplightColor.Green]).toBeTruthy()
  })

  it('defines size classes for every StoplightSize', () => {
    for (const size of Object.values(StoplightSize)) {
      const classes = stoplightSizeClasses[size]
      expect(classes.root).toBeTruthy()
      expect(classes.light).toBeTruthy()
      expect(classes.glow).toBeTruthy()
    }
  })
})
