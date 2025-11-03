import React from 'react'
import Tile from './Tile'

interface Props {
  board: number[]
  size: number
  onTouchStart?: React.TouchEventHandler
  onTouchEnd?: React.TouchEventHandler
}

const Board: React.FC<Props> = ({ board, size, onTouchStart, onTouchEnd }) => {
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
