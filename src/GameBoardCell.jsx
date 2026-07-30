import { useState, useContext, useEffect } from "react";
import GameBoardContext from "./GameBoardContext";
import mineImage from "./assets/mine.png"

export default function GameBoardCell(props) {

    const mine = props.mine;
    const nearbyMines = props.nearbyMines;
    const adjacencyMatrixLocation = props.adjacencyMatrixLocation;
    const [ hidden, setHidden ] = useState(true);
    const printValue = (mine ? <img className='game-board-cell' src={mineImage} alt="mine"/> : nearbyMines ? nearbyMines : "");

    const { adjacencyMatrix, cellsToRefresh, setSelectedCellAdjacencyMatrixLocation } = useContext(GameBoardContext);

    useEffect(() => {
        if (cellsToRefresh.indexOf(adjacencyMatrixLocation) >= 0) {
            setHidden(false);
        }
    }, [cellsToRefresh])

    const handleClick = () => {
        if (nearbyMines == 0 && !mine && hidden) {
            setSelectedCellAdjacencyMatrixLocation(adjacencyMatrixLocation);
            //console.log(adjacencyMatrixLocation);
        }
        setHidden(false);
    }

    return (
        <button className='game-board-cell' role='game-board-cell' data-cellhidden={hidden} onClick={() => {handleClick()}}>{hidden ? "" : printValue}</button>
    )
}