import React, { useState, useEffect } from "react";
import { useSocket } from "../../../hooks/socket";
import "./Race-control.css";

const Racecontrol = () => {

    const [races, setRaces] = useState([]);
    const [selectedRace, setSelectedRace] = useState(null);

    const socket = useSocket();

    useEffect(() => {
      fetch("http://localhost:5000/api/races")
        .then(res => res.json())
        .then(races => {
          const activeRaces = races.filter(race => race.state !== "FINISHED");
          setRaces(activeRaces);
        })
        .catch(console.error);
    }, [socket]);

    useEffect(() => {
      if (socket) {
        socket.on("race_update", (updatedRaces) => {
          const filteredRaces = updatedRaces.filter(race => race.state !== "FINISHED");
          setRaces(filteredRaces);
        });
      }

      return () => {
        if (socket) {
        socket.off("race_update");
        }
      }
    }, [socket]);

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
                                <th>Race state</th>
                            </tr>
                        </thead>
                        {races.map((race) => (
                            <tbody
                                key={race.id}
                                className="racesTable"
                                onClick={() => setSelectedRace(race)}
                            >
                                {race.drivers.map((driver, i) => (
                                    <tr key={driver.driverId || i}>
                                        <td>{i === 0 ? race.name : ""}</td>
                                        <td>{driver.driverName}</td>
                                        <td>{driver.carNumber}</td>
                                        <td>{i === 0 ? race.state : ""}</td>
                                    </tr>
                                ))}
                            </tbody>
                        ))}
                    </table>
                </div>

                {selectedRace && (
                    <div>
                        
                    </div>
                )}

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