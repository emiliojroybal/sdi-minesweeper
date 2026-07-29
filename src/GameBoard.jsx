import { useEffect, useState } from "react";
import GameBoardCell from "./GameBoardCell";


function createNewBoard(x, y) {
    const newBoard = [];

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
        if (validLocation) mineLocations.push([randomX, randomY]);
    }

    for (let i = 0; i < x; i++) {
        const newBoardRow = [];
        for (let j = 0; j < y; j++) {
            let mine = false;
            let nearbyMines = 0;
            for (let mineLocation of mineLocations) {
                if (mineLocation[0] == i && mineLocation[1] == j) {
                    mine = true;
                }

                if (Math.abs(mineLocation[0] - i) == 1 && Math.abs(mineLocation[1] - j) == 1) {
                    nearbyMines += 1;
                }
            }
            newBoardRow.push(<GameBoardCell mine={mine} nearbyMines={nearbyMines}/>);
        }
        newBoard.push(newBoardRow);
    }

    return newBoard;
}

function displayBoard(board) {
    const rows = [];

    for (let row of board) {
        rows.push(
        <div className='game-board-row'>
            {row}
        </div>)
    }

    return rows;
}

export default function GameBoard() {

    const [ gameBoard, setGameBoard ] = useState([]);

    useEffect(() => {
        setGameBoard(createNewBoard(10, 10));
    }, []);
    
    
    return (
        <section role="game-board">
            <h2>Game Board</h2>
            <div id='game-board-cells'>
                {displayBoard(gameBoard)}
            </div>
        </section>
    )
}