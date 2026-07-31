import { renderHook, act } from '@testing-library/react'
import {
  StoplightColor,
  useStoplightCycle,
} from 'hooks/useStoplightCycle'

describe('useStoplightCycle', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('defaults to green', () => {
    const { result } = renderHook(() => useStoplightCycle())
    expect(result.current).toBe(StoplightColor.Green)
  })

  it('honors initialColor', () => {
    const { result } = renderHook(() =>
      useStoplightCycle({ initialColor: StoplightColor.Red }),
    )
    expect(result.current).toBe(StoplightColor.Red)
  })

  it('advances green → yellow → red → green using default durations', () => {
    const { result } = renderHook(() => useStoplightCycle())

    expect(result.current).toBe(StoplightColor.Green)

    act(() => {
      jest.advanceTimersByTime(5000)
    })
    expect(result.current).toBe(StoplightColor.Yellow)

    act(() => {
      jest.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(StoplightColor.Red)

    act(() => {
      jest.advanceTimersByTime(2000)
    })
    expect(result.current).toBe(StoplightColor.Green)
  })

  it('uses custom durations and does not transition early', () => {
    const { result } = renderHook(() =>
      useStoplightCycle({
        greenDurationMs: 300,
        yellowDurationMs: 200,
        redDurationMs: 100,
        initialColor: StoplightColor.Green,
      }),
    )

    act(() => {
      jest.advanceTimersByTime(299)
    })
    expect(result.current).toBe(StoplightColor.Green)

    act(() => {
      jest.advanceTimersByTime(1)
    })
    expect(result.current).toBe(StoplightColor.Yellow)

    act(() => {
      jest.advanceTimersByTime(199)
    })
    expect(result.current).toBe(StoplightColor.Yellow)

    act(() => {
      jest.advanceTimersByTime(1)
    })
    expect(result.current).toBe(StoplightColor.Red)

    act(() => {
      jest.advanceTimersByTime(99)
    })
    expect(result.current).toBe(StoplightColor.Red)

    act(() => {
      jest.advanceTimersByTime(1)
    })
    expect(result.current).toBe(StoplightColor.Green)
  })

  it('clears timeout on unmount', () => {
    const { unmount } = renderHook(() =>
      useStoplightCycle({ greenDurationMs: 1000 }),
    )

    unmount()

    expect(() => {
      act(() => {
        jest.advanceTimersByTime(1000)
      })
    }).not.toThrow()
  })
})
