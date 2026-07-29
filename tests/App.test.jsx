import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";
import GameBoardCell from "../src/GameBoardCell";
import { describe, beforeEach, test, expect, vi } from "vitest";

let createNewBoardMock;
let displayBoardMock;

const testBoard = [
            [
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={true} nearbyMines={0}/>,
                <GameBoardCell mine={false} nearbyMines={2}/>,
                <GameBoardCell mine={false} nearbyMines={1}/>,
            ],
            [
                <GameBoardCell mine={false} nearbyMines={2}/>,
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={false} nearbyMines={3}/>,
                <GameBoardCell mine={true} nearbyMines={0}/>,
            ],
            [
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={true} nearbyMines={0}/>,
                <GameBoardCell mine={false} nearbyMines={2}/>,
                <GameBoardCell mine={false} nearbyMines={1}/>,
            ],
            [
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={false} nearbyMines={1}/>,
                <GameBoardCell mine={false} nearbyMines={0}/>,
            ]
]

describe("Main page and board", () => {

    beforeEach(() => {
        createNewBoardMock = vi.fn();
        createNewBoardMock.mockReturnValue(testBoard)
        vi.stubGlobal("createNewBoard", createNewBoardMock);

        displayBoardMock = vi.fn();
        displayBoardMock.mockReturnValue([
            <div className='game-board-row'>
                {testBoard[0]}
            </div>,
            <div className='game-board-row'>
                {testBoard[1]}
            </div>,
            <div className='game-board-row'>
                {testBoard[2]}
            </div>,
            <div className='game-board-row'>
                {testBoard[3]}
            </div>
        ])
        vi.stubGlobal("displayBoard", displayBoardMock);

        render(<App />);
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

    test("Places 10 mines on the board", async () => {
        const boardCells = await screen.findAllByText('hidden');
        
        let numMines = 0;
        for (let i = 0; i < boardCells.length; i++) {
            const boardRow = within(boardCells[i]).getAllByText('hidden');
            for (let j = 0; j < boardRow.length; j++) {
                fireEvent.click(boardRow[j]);
                if (boardRow[j].textContent == "mine") {
                    numMines += 1;
                }
            }
        }

        expect(numMines).toBe(10);
    })

    test("Clicking cells with no adjacent mine cells reveal all connecting non-mine cells", async () => {
        const boardCells = await screen.findAllByText('hidden');

        const firstCell = within(boardCells[0])[0]
        fireEvent.click(firstCell);



    })
})

describe("Board Cell Logic", () => {

    beforeEach(() => {
        render(<App />);
    })

    test("Clicking on cell unhides it", async () => {
        const boardCells = await screen.findAllByText('hidden');

        expect(boardCells[0].textContent).toBe('hidden');
        fireEvent.click(boardCells[0]);

        expect(boardCells[0].textContent).oneOf(['', 'mine']);
    })
})