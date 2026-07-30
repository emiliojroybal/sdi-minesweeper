import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";
import GameBoardCell from "../src/GameBoardCell";
import { BrowserRouter } from "react-router-dom";
import { describe, beforeEach, test, expect, vi } from "vitest";

const testBoard = [
            [
                {mine: false, nearbyMines: 1},
                {mine: true, nearbyMines: 0},
                {mine: false, nearbyMines: 2},
                {mine: false, nearbyMines: 1},
            ],
            [
                {mine: false, nearbyMines: 1},
                {mine: false, nearbyMines: 1},
                {mine: false, nearbyMines: 2},
                {mine: true, nearbyMines: 0},
            ],
            [
                {mine: false, nearbyMines: 0},
                {mine: false, nearbyMines: 0},
                {mine: false, nearbyMines: 1},
                {mine: false, nearbyMines: 1},
            ],
            [
                {mine: false, nearbyMines: 0},
                {mine: false, nearbyMines: 0},
                {mine: false, nearbyMines: 0},
                {mine: false, nearbyMines: 0},
            ]
]

describe("Main page and board", () => {

    beforeEach(async () => {
        render(
            <BrowserRouter>
                <App initialBoard={[...testBoard]}/>
            </BrowserRouter>
        )

        const startButton = await screen.findByText("Start!");
        fireEvent.click(startButton);
    })

    test("Renders the App and shows title", async () => {
        //RTL using the render function
        //Companion libraries supporting matchers and expects:
        expect(screen.getByText("Minesweeper")).toBeInTheDocument();
        //Companion libraries for the User-Event:
        //await userEvent.click(screen.getByText("Count is 0"));
        //Note below that we change the "get" to "find"
        // since you have to wait for the async .click to occur
        //expect(await screen.findByText("Count is 1")).toBeInTheDocument();
    });

    test("Displays 4x4 game board", async () => {

        expect(screen.getByRole('game-board')).toBeInTheDocument()

        expect(screen.getAllByRole('game-board-cell').length).toBe(16);
    })

    test("Places 2 mines on the board", async () => {
        const boardCells = await screen.findAllByText('hidden');
        
        let numMines = 0;
        boardCells.forEach((cell) => {
            fireEvent.click(cell);
            if (cell.textContent == "mine") {
                numMines += 1;
            }
        })

        expect(numMines).toBe(2);
    })

    test("Clicking cells with no adjacent mine cells reveal all connecting non-mine cells", async () => {
        const boardCells = await screen.findAllByText('hidden');

        const emptyCells = [8, 9, 12, 13, 14, 15]
        const emptyCell = boardCells[15];
        fireEvent.click(emptyCell);

        emptyCells.forEach((cellNumber) => {expect(boardCells[cellNumber].textContent).toBe('');})

    })
})

describe("Board Cell Logic", () => {

    beforeEach(() => {
        render(
            <BrowserRouter>
                <App initialBoard={[...testBoard]}/>
            </BrowserRouter>
        )
    })

    test("Clicking on cell unhides it", async () => {
        const boardCells = await screen.findAllByText('hidden');

        expect(boardCells[0].textContent).toBe('hidden');
        fireEvent.click(boardCells[0]);

        expect(boardCells[0].textContent).oneOf(['', 'mine', '1', '2', '3', '4', '5', '6', '7', '8']);
    })
})