import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import GameBoard from './GameBoard'
import StartPage from './StartPage'

function App({ initialBoard }) {
  const [ boardLength, setBoardLength ] = useState(10);
  const [ boardWidth, setBoardWidth ] = useState(10);
  const [ boardDifficulty, setBoardDifficulty ] = useState(1);

  return (
    <>
      <h1>Minesweeper</h1>
      <Routes>
        <Route path={"/"} element={<StartPage setBoardLength={setBoardLength} setBoardWidth={setBoardWidth}/>}></Route>
        <Route path={"/game"} element={<GameBoard initialBoard={initialBoard} boardLength={boardLength} boardWidth={boardWidth}/>}></Route>
      </Routes>
    </>
  )
}

export default App
