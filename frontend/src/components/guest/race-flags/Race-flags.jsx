import React, { useRef } from "react";
import "./Race-flags.css";

function Raceflags() {
    const divRef = useRef(null);

    const handleFullscreen = () => {
        if (divRef.current) {
            divRef.current.requestFullscreen();
        }
    };

    return (
        <div className="colorBody">
            <div className="colorContainer">
                <h2 className="flagH2">Guest race flags</h2>
                <button className="makeFull" onClick={handleFullscreen}>
                    Fullscreen
                </button>
                <h3>Current race flag</h3>
                <div id="color" ref={divRef}></div>
                <h2 className="flagH2">Back to homepage!</h2>
                <a href="/" className="link" target="_blank">Homepage</a>
            </div>
        </div>
    );
}

export default Raceflags;