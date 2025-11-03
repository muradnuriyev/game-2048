import type { Direction, GameState, MoveResult } from '@/types'

const START_TILES = 2

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function clone<T>(a: T): T {
  return JSON.parse(JSON.stringify(a))
}

export function createEmptyBoard(size: number): number[] {
  return Array(size * size).fill(0)
}

export function index(row: number, col: number, size: number): number {
  return row * size + col
}

function spawnRandomTile(board: number[], size: number): boolean {
  const empties = board
    .map((v, i) => (v === 0 ? i : -1))
    .filter((i) => i !== -1)

  if (empties.length === 0) return false
  const at = randChoice(empties)
  board[at] = Math.random() < 0.9 ? 2 : 4
  return true
}

export function initialState(size = 4, best = 0): GameState {
  const board = createEmptyBoard(size)
  for (let i = 0; i < START_TILES; i++) spawnRandomTile(board, size)
  return { board, score: 0, best, size, won: false, over: false }
}

function slideAndMerge(line: number[]): { newLine: number[]; gained: number } {
  const filtered = line.filter((v) => v !== 0)
  const result: number[] = []
  let gained = 0

  let i = 0
  while (i < filtered.length) {
    if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2
      result.push(merged)
      gained += merged
      i += 2
    } else {
      result.push(filtered[i])
      i += 1
    }
  }
  while (result.length < line.length) result.push(0)
  return { newLine: result, gained }
}

export function canMove(board: number[], size: number): boolean {
  // есть пустые?
  if (board.some((v) => v === 0)) return true

  // есть соседние одинаковые?
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const v = board[index(r, c, size)]
      if (
        (c + 1 < size && v === board[index(r, c + 1, size)]) ||
        (r + 1 < size && v === board[index(r + 1, c, size)])
      ) {
        return true
      }
    }
  }
  return false
}

export function move(state: GameState, dir: Direction): MoveResult {
  if (state.over) return { state, moved: false }

  const s = clone(state) as GameState
  let moved = false
  let gainedTotal = 0
  const { size } = s
  const newBoard = s.board.slice()

  const getLine = (k: number): number[] => {
    if (dir === 'left' || dir === 'right') {
      const row = Math.floor(k)
      const line = []
      for (let c = 0; c < size; c++) line.push(newBoard[index(row, c, size)])
      return dir === 'left' ? line : line.reverse()
    } else {
      const col = Math.floor(k)
      const line = []
      for (let r = 0; r < size; r++) line.push(newBoard[index(r, col, size)])
      return dir === 'up' ? line : line.reverse()
    }
  }

  const putLine = (k: number, line: number[]) => {
    const l = (dir === 'left' || dir === 'up') ? line : line.slice().reverse()
    if (dir === 'left' || dir === 'right') {
      const row = Math.floor(k)
      for (let c = 0; c < size; c++) newBoard[index(row, c, size)] = l[c]
    } else {
      const col = Math.floor(k)
      for (let r = 0; r < size; r++) newBoard[index(r, col, size)] = l[r]
    }
  }

  for (let k = 0; k < size; k++) {
    const line = getLine(k)
    const before = line.join(',')
    const { newLine, gained } = slideAndMerge(line)
    const after = newLine.join(',')
    if (before !== after) moved = true
    gainedTotal += gained
    putLine(k, newLine)
  }

  if (moved) {
    s.board = newBoard
    s.score += gainedTotal
    s.best = Math.max(s.best, s.score)
    spawnRandomTile(s.board, size)
    s.won = s.won || s.board.some((v) => v >= 2048)
    s.over = !canMove(s.board, size)
    return { state: s, moved: true }
  } else {
    return { state: state, moved: false }
  }
}

/** Лёгкий API для будущего ML-агента */
export function getObservation(state: GameState): number[] {
  return state.board.slice()
}

export function applyAction(state: GameState, dir: Direction): GameState {
  return move(state, dir).state
}
