import { useEffect, useState } from "react";
import GameBoardCell from "./GameBoardCell";
import GameBoardContext from "./GameBoardContext";
import { useNavigate } from "react-router-dom";

let adjacencyMatrix = [];
let adjacencyMatrixMineLocations = [];

function createNewBoard(x, y) {
    const newBoard = [];

    const mineLocations = setMines(x, y);

    for (let i = 0; i < x; i++) {
        const newBoardRow = [];
        for (let j = 0; j < y; j++) {
            let mine = false;
            let nearbyMines = 0;
            for (let mineLocation of mineLocations) {
                if (mineLocation[0] == i && mineLocation[1] == j) {
                    mine = true;
                } else if (Math.abs(mineLocation[0] - i) <= 1 && Math.abs(mineLocation[1] - j) <= 1) {
                    nearbyMines += 1;
                }
            }

            newBoardRow.push({mine, nearbyMines});
        }
        newBoard.push(newBoardRow);
    }
    return newBoard;
}

function setMines(x, y) {
    let mineLocations = [];
    while (mineLocations.length < 10) {
        const randomX = Math.floor(Math.random() * x);
        const randomY = Math.floor(Math.random() * y);
        let validLocation = true;
        for (let mineLocation of mineLocations) {
            if (mineLocation[0] == randomX && mineLocation[1] == randomY) {
                console.log(`Mine Location ${randomX}, ${randomY} taken!`);
                validLocation = false;
                break;
            }
        }
        if (validLocation) {
            mineLocations.push([randomX, randomY]);
        };
    }

    return mineLocations;
}

function getComponetizedBoard(board) {

    const componetizedBoard = [];
    const newAdjacencyMatrix = [];
    const newAdjacencyMatrixMineLocations = [];

    for (let i = 0; i < board.length; i++) {
        const x = board.length;
        let boardRow = board[i];
        let componetizedBoardRow = [];
        for (let j = 0; j < boardRow.length; j++) {
            const y = boardRow.length;
            const adjacencyMatrixRow = [];
            const isLeftEdge = (j == 0) ? true : false;
            const isRightEdge = (j == boardRow.length - 1) ? true : false;
            for (let k = 0; k < x*y; k++) {
                if (isLeftEdge) {
                    if (k == (i*y + j + 1) || k == ((i - 1)*y + j) || k == ((i + 1)*y + j) 
                    || k == ((i - 1)*y + j + 1) || k == ((i + 1)*y + j + 1)) {
                        adjacencyMatrixRow.push(1);
                    } else adjacencyMatrixRow.push(0);
                } else if (isRightEdge) {
                    if (k == (i*y + j - 1) || k == ((i - 1)*y + j) || k == ((i + 1)*y + j) 
                    || k == ((i - 1)*y + j - 1) || k == ((i + 1)*y + j - 1)) {
                        adjacencyMatrixRow.push(1);
                    } else adjacencyMatrixRow.push(0);
                } else {
                    if (k == (i*y + j - 1) || k == (i*y + j + 1) || k == ((i -  1)*y + j) || k == ((i + 1)*y + j) 
                    || k == ((i - 1)*y + j - 1) || k == ((i + 1)*y + j - 1) || k == ((i - 1)*y + j + 1) 
                    || k == ((i + 1)*y + j + 1)) {
                        adjacencyMatrixRow.push(1);
                    } else adjacencyMatrixRow.push(0);
                }
                
                
            }
            newAdjacencyMatrix.push(adjacencyMatrixRow);

            let mine = boardRow[j].mine;
            let nearbyMines = boardRow[j].nearbyMines;
            let adjacencyMatrixLocation = 0;
            if (boardRow[j].mine) {
                newAdjacencyMatrixMineLocations.push(i*y + j);
            }
            componetizedBoardRow.push(<GameBoardCell mine={mine} nearbyMines={nearbyMines} adjacencyMatrixLocation={i*y + j}/>);
        }
        componetizedBoard.push(componetizedBoardRow)
    }

    console.log(componetizedBoard);
    return [ componetizedBoard, newAdjacencyMatrix, newAdjacencyMatrixMineLocations ];
}

function displayBoard(componetizedBoard) {
    const rows = [];

    for (let row of componetizedBoard) {
        rows.push(
            <div className='game-board-row'>
                {row}
            </div>
        )
    }

    return rows;
}

function getConnectingNoMineCells(board, currentCell, connectingNoMineCells = []) {
    if (connectingNoMineCells.indexOf(currentCell) >= 0) return [];
    if (adjacencyMatrixMineLocations.indexOf(currentCell) >= 0) return [];
    connectingNoMineCells.push(currentCell);
    let nearbyMines = 0;
    adjacencyMatrix[currentCell].forEach((cellValue, index) => {
        if (cellValue == 1 && adjacencyMatrixMineLocations.indexOf(index) >= 0) {
                nearbyMines++;
        }
    })

    if (nearbyMines > 0) return [];

    adjacencyMatrix[currentCell].forEach((cellValue, index) => {

        if (cellValue == 1) {
            if (adjacencyMatrixMineLocations.indexOf(index) < 0 && connectingNoMineCells.indexOf(index) < 0) {
                getConnectingNoMineCells(board, index, connectingNoMineCells);
            } else nearbyMines++;
        }
    })

    return connectingNoMineCells;
}

export default function GameBoard({ initialBoard, boardLength, boardWidth }) {

    const [ gameBoard, setGameBoard ] = useState([]);
    const [ selectedCellAdjacencyMatrixLocation, setSelectedCellAdjacencyMatrixLocation ] = useState(null);
    const [ cellsToRefresh, setCellsToRefresh ] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const newGameBoard = (initialBoard ?? createNewBoard(boardLength, boardWidth))
        const [ newComponetizedGameBoard, newAdjacencyMatrix, newAdjacencyMatrixMineLocations ] = getComponetizedBoard(newGameBoard);
        adjacencyMatrix = newAdjacencyMatrix;
        adjacencyMatrixMineLocations = newAdjacencyMatrixMineLocations;
        setGameBoard(newComponetizedGameBoard);
    }, [initialBoard]);

    useEffect(() => {
        if (selectedCellAdjacencyMatrixLocation !== null) {
            setCellsToRefresh(getConnectingNoMineCells(gameBoard, selectedCellAdjacencyMatrixLocation));
        }
    }, [selectedCellAdjacencyMatrixLocation])

    const valueObject = { adjacencyMatrix, cellsToRefresh, setSelectedCellAdjacencyMatrixLocation };

    return (
        <GameBoardContext.Provider value={valueObject}>
            <button id="game-board-new-game-button" onClick={() => navigate("/")}>New Game</button>
            <section role="game-board">
                <h2>Game Board</h2>
                <div id='game-board-cells'>
                    {displayBoard(gameBoard)}
                </div>
            </section>
        </GameBoardContext.Provider>
    )
}