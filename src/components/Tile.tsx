import React from 'react'

interface Props {
  value: number
}

const Tile: React.FC<Props> = ({ value }) => {
  const classes = ['tile']
  if (value) classes.push(`tile-${Math.min(value, 2048)}`)
  return (
    <div className={classes.join(' ')}>
      {value !== 0 ? value : ''}
    </div>
  )
}

export default Tile
