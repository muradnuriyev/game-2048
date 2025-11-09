// Core types used by the 2048 logic and UI
export type Direction = 'left' | 'right' | 'up' | 'down'

/** Full game state shape held by the UI and logic. */
export interface GameState {
  board: number[]        // длина size*size, 0 = пусто
  score: number
  best: number
  size: number
  won: boolean
  over: boolean
}

/** Result of attempting a move */
export interface MoveResult {
  state: GameState
  moved: boolean
}

/** Minimal action description (unused but kept for completeness) */
export interface Action {
  type: 'move' | 'reset'
  direction?: Direction
}
