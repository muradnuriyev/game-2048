import React from 'react'
import Board from '@components/Board'
import { useGame } from '@hooks/useGame'
import type { Direction } from './types'

// Main application component: wires the game hook to UI controls

export default function App() {
  const { state, newGame, doMove, onTouchStart, onTouchEnd } = useGame(4)

  // Helper to bind direction buttons
  const handleButton = (dir: Direction) => () => doMove(dir)

  return (
    <div className="app">
      <header className="top">
        <h1>2048</h1>
        <div className="scores">
          <div className="score">
            <div className="label">SCORE</div>
            <div className="value">{state.score}</div>
          </div>
          <div className="score">
            <div className="label">BEST</div>
            <div className="value">{state.best}</div>
          </div>
          <button className="btn" onClick={newGame}>New Game</button>
        </div>
      </header>

      {/* Game board */}
      <Board
        board={state.board}
        size={state.size}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      />

      <div className="controls">
        <div className="row">
          <button className="ctrl" onClick={handleButton('up')}>↑</button>
        </div>
        <div className="row">
          <button className="ctrl" onClick={handleButton('left')}>←</button>
          <button className="ctrl" onClick={handleButton('down')}>↓</button>
          <button className="ctrl" onClick={handleButton('right')}>→</button>
        </div>
        <p className="hint">Use ← ↑ → ↓ or WASD. Tap/Swipe on mobile.</p>
      </div>

      {/* End-game overlay */}
      {(state.over || state.won) && (
        <div className="overlay">
          <div className="modal">
            <h2>{state.won ? 'You win!' : 'Game over'}</h2>
            <p>Score: {state.score}</p>
            <button className="btn" onClick={newGame}>Try again</button>
          </div>
        </div>
      )}

      {/* Developer info / simple agent API docs */}
      <footer className="footer">
        <details>
          <summary>API for agents (ML-ready)</summary>
          <pre>
{`// observation = массив 16 чисел (0 = пустая клетка)
import { getObservation, applyAction } from '@logic/game'
// состояния доступны в useGame.state
// действие: 'left' | 'right' | 'up' | 'down'
// пример:
const obs = getObservation(state)
const after = applyAction(state, 'left')`}
          </pre>
        </details>
      </footer>
    </div>
  )
}
