import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StartPage({ setBoardLength, setBoardWidth }) {
    const navigate = useNavigate();
    const [ tempLength, setTempLength ] = useState(10);
    const [ tempWidth, setTempWidth ] = useState(10);
    const [ showErrors, setShowErrors ] = useState(false);

    const handleStart = () => {
        if ((tempLength <= 50) && (tempLength >= 5) && (tempWidth <= 50) && (tempWidth >= 5)) {
            setShowErrors(false);
            setBoardLength(tempLength);
            setBoardWidth(tempWidth);
            navigate("/game");
        } else setShowErrors(true);
        
    }

    return (
        <div id="start-page">
            <h3>Specify length (5-50): </h3>
            <input id="start-page-length-input" defaultValue={10} onChange={(e) => setTempLength(e.target.value)}/>
            
            <h3>Specify width (5-50): </h3>
            <input id="start-page-width-input" defaultValue={10} onChange={(e) => setTempWidth(e.target.value)}/>

            <button id="start-button" onClick={() => handleStart()}>Start!</button>
            <div id="start-page-error-container" hidden={!showErrors}>
                <p hidden={(tempLength <= 50) && (tempLength >= 5)}>Invalid length!</p>
                <p hidden={(tempWidth <= 50) && (tempWidth >= 5)}>Invalid width!</p>
            </div>
        </div>
    )
}