import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Direction, GameState } from '@/types'
import { initialState, move } from '@logic/game'

const LS_KEY = 'react-2048-best'

function readBest(): number {
  try {
    const v = localStorage.getItem(LS_KEY)
    return v ? Number(v) : 0
  } catch {
    return 0
  }
}

function writeBest(n: number) {
  try {
    localStorage.setItem(LS_KEY, String(n))
  } catch {}
}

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
    window.addEventListener('keydown', onKeyDown, { passive: false })
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onKeyDown])

  // touch gestures
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }, [])

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null
    const threshold = 24
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return
    if (Math.abs(dx) > Math.abs(dy)) doMove(dx > 0 ? 'right' : 'left')
    else doMove(dy > 0 ? 'down' : 'up')
  }, [doMove])

  return useMemo(() => ({
    state, newGame, doMove, onTouchStart, onTouchEnd
  }), [state, newGame, doMove, onTouchStart, onTouchEnd])
}
