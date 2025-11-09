import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// React hook that encapsulates the 2048 game state and controls
import type { Direction, GameState } from '@/types'
import { initialState, move } from '@logic/game'

// LocalStorage key for persisting the best score
const LS_KEY = 'react-2048-best'

// Read the best score from LocalStorage (failsafe to 0)
function readBest(): number {
  try {
    const v = localStorage.getItem(LS_KEY)
    return v ? Number(v) : 0
  } catch {
    return 0
  }
}

// Write the best score to LocalStorage (ignore failures)
function writeBest(n: number) {
  try {
    localStorage.setItem(LS_KEY, String(n))
  } catch {}
}

/**
 * useGame: orchestrates the game state, keyboard/touch controls, and persistence.
 * Returns state + actions suitable for UI components.
 */
export function useGame(size = 4) {
  const [state, setState] = useState<GameState>(() => initialState(size, readBest()))
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    writeBest(state.best)
  }, [state.best])

  const newGame = useCallback(() => {
    setState(initialState(size, readBest()))
  }, [size])

  const doMove = useCallback((dir: Direction) => {
    setState((prev) => move(prev, dir).state)
  }, [])

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    // Map arrow and WASD keys to 2048 directions
    const map: Record<string, Direction> = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      a: 'left',
      d: 'right',
      w: 'up',
      s: 'down'
    }
    const dir = map[e.key]
    if (dir) {
      e.preventDefault()
      doMove(dir)
    }
  }, [doMove])

  useEffect(() => {
    // Attach a non-passive keydown handler to prevent page scroll on arrows
    window.addEventListener('keydown', onKeyDown, { passive: false })
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onKeyDown])

  // touch gestures
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    // Record initial touch point for swipe detection
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }, [])

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    // Compute swipe delta and trigger a direction if threshold exceeded
    if (!touchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null
    const threshold = 24 // minimal pixels to consider a swipe
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return
    if (Math.abs(dx) > Math.abs(dy)) doMove(dx > 0 ? 'right' : 'left')
    else doMove(dy > 0 ? 'down' : 'up')
  }, [doMove])

  return useMemo(() => ({
    state, newGame, doMove, onTouchStart, onTouchEnd
  }), [state, newGame, doMove, onTouchStart, onTouchEnd])
}
