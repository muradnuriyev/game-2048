export type Direction = 'left' | 'right' | 'up' | 'down'

export interface GameState {
  board: number[]        // длина size*size, 0 = пусто
  score: number
  best: number
  size: number
  won: boolean
  over: boolean
}

export interface MoveResult {
  state: GameState
  moved: boolean
}

export interface Action {
  type: 'move' | 'reset'
  direction?: Direction
}
