import { useState } from 'react'
import './App.css'
import GameBoard from './GameBoard'

function App({ initialBoard }) {

  return (
    <>
      <h1>Minesweeper</h1>
      <GameBoard initialBoard={initialBoard} />
    </>
  )
}

export default App
