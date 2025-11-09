import React from 'react'
import Tile from './Tile'

// Square board that renders a grid of tiles using CSS Grid

interface Props {
  // Flat array of tile values (0 = empty)
  board: number[]
  // Board size (NxN)
  size: number
  onTouchStart?: React.TouchEventHandler
  onTouchEnd?: React.TouchEventHandler
}

const Board: React.FC<Props> = ({ board, size, onTouchStart, onTouchEnd }) => {
  // Configure grid template to match the current size
  const style: React.CSSProperties = {
    gridTemplateColumns: `repeat(${size}, 1fr)`,
    gridTemplateRows: `repeat(${size}, 1fr)`
  }
  return (
    <div className="board-wrap" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="board" style={style}>
        {board.map((v, i) => <Tile key={i} value={v} />)}
      </div>
    </div>
  )
}

export default Board
