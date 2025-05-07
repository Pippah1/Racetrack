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

            <header className="controlHeader">
                <h1>Race Control</h1>
                <a href="/" className="homeLink">🏠 Homepage</a>
            </header>

            <div className="controlRace">
                <div className="raceInfoContainer">
                    <span>Racename</span>
                    <span>{raceMode}</span>
                    <span>Timer</span>
                </div>
                <div className="flagContainer">
                    <div className="controlFlags">
                        <button className="controlSafe" id="controlFlag" onClick={() => updateRaceMode("Safe")}>Safe</button>
                        <button className="controlHazard" id="controlFlag" onClick={() => updateRaceMode("Hazard")}>Hazard</button>
                        <button className="controlDanger" id="controlFlag" onClick={() => updateRaceMode("Danger")}>Danger</button>
                        <button className="controlFinish" id="controlFlag" onClick={() => updateRaceMode("Finish")}>Finish</button>
                    </div>
                </div>
            </div>

            <div className="raceSessions">
                <h2>Race Sessions</h2>
                <table className="controlTable">
                    <thead className="controlThead">
                        <tr>
                            <th>Race Session</th>
                            <th>Race state</th>
                        </tr>
                    </thead>
                    {races.map((race) => (
                        <tbody
                            key={race.id}
                            className="racesTable"
                            onClick={() => setSelectedRace(race)}
                        >
                            <tr>
                                <td>{race.name}</td>
                                <td>{race.state}</td>
                            </tr>
                        </tbody>
                    ))}
                </table>
            </div>

            <div className="lapTimes">
                <h2>Lap times</h2>
                <thead className="controlThead">
                    <tr>
                        <th>Driver</th>
                        <th>Time</th>
                    </tr>
                </thead>
                <tbody
                    className="racesTable"
                >
                    <tr>
                        <td>Andri</td>
                        <td>1:34</td>
                    </tr>
                </tbody>
            </div>

        </div>             
    );
}

export default Racecontrol;