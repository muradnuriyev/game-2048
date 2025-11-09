import React from 'react'

interface Props {
  // Numeric tile value (0 renders as empty cell)
  value: number
}

const Tile: React.FC<Props> = ({ value }) => {
  // Base class + value-based modifier (capped at 2048 for styles)
  const classes = ['tile']
  if (value) classes.push(`tile-${Math.min(value, 2048)}`)
  return (
    <div className={classes.join(' ')}>
      {value !== 0 ? value : ''}
    </div>
  )
}

export default Tile
