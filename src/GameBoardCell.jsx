import { useState } from "react";

export default function GameBoardCell(props) {

    const mine = props.mine;
    const nearbyMines = props.nearbyMines;
    const [ hidden, setHidden ] = useState(true);

    return (
        <button className='game-board-cell' role='game-board-cell' onClick={() => setHidden(false)}>{hidden ? "hidden" : mine ? "mine" : nearbyMines}</button>
    )
}