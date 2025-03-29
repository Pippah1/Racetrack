import React, { useState } from "react";
import "./Race-control.css";

const Racecontrol = () => {

    const [raceMode, setRaceMode] = useState("Safe");
    
    function updateRaceMode(status) {
        if (raceMode === status) {
            alert(`Race mode has already been set to ${status}!`)
            return;
        }
        setRaceMode(status);
    }

    return (
        <div className="controlBody">
            <div>
                <header className="controlHeader">
                    <h1>Race Control</h1>
                    <a href="/" className="homeLink">🏠 Homepage</a>
                </header>
                <div>
                    <h3>Race Sessions (midagi lambist)</h3>

                    <table className="controlTable">
                        <thead className="controlThead">
                            <tr>
                                <th>Race Session</th>
                                <th>Driver</th>
                                <th>Car</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan={3}>Session 1-ACTIVE RACE</td>
                            </tr>
                            <tr>
                                <td>Session 1</td>
                                <td>Andri</td>
                                <td>Audi</td>
                            </tr>
                            <tr>
                                <td>Session 1</td>
                                <td>Rasmus</td>
                                <td>Skoda</td>
                            </tr>

                            <tr>
                                <td colSpan={3}>Session 2-random stuff</td>
                            </tr>
                            <tr>
                                <td>Session 2</td>
                                <td>Leclerc</td>
                                <td>Ferrari</td>
                            </tr>
                            <tr>
                                <td>Session 2</td>
                                <td>Norris</td>
                                <td>McLaren</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

                <div className="controlStats">
                    <div className="controlStat">
                        <h3>Race Timer</h3>
                        <p>timer(peab tegema)</p>
                    </div>

                    <div className="controlStat">
                        <h3>Race mode status</h3>
                        <p>{raceMode}</p>
                    </div>

                    <div className="controlStat">
                        <h3>Current Lap</h3>
                        <p>jälle vaja midagi teha</p>
                    </div>
                </div>

                <div className="flagContainer">
                    <h2>Flag Control</h2>
                    <div className="controlFlags">
                        <button className="controlSafe" id="controlFlag" onClick={() => updateRaceMode("Safe")}>Safe</button>
                        <button className="controlHazard" id="controlFlag" onClick={() => updateRaceMode("Hazard")}>Hazard</button>
                        <button className="controlDanger" id="controlFlag" onClick={() => updateRaceMode("Danger")}>Danger</button>
                        <button className="controlFinish" id="controlFlag" onClick={() => updateRaceMode("Finish")}>Finish</button>
                    </div>
                </div>

                <div className="sessionContainer">
                    <div className="sessionControl">
                        <h2>Start Race</h2>
                        <button>Start</button>
                    </div>

                    <div className="sessionControl">
                        <h2>Finish Race</h2>
                        <button>End</button>
                    </div>

                    <div className="sessionControl">
                        <h2>End Session</h2>
                        <button>End Session</button>
                    </div>

                </div>
                
            </div>    
        </div>
    );
}

export default Racecontrol;