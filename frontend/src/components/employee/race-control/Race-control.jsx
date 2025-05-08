import React, { useState, useEffect } from "react";
import { useSocket } from "../../../hooks/socket";
import "./Race-control.css";

const Racecontrol = () => {

    const [races, setRaces] = useState([]);
    const [selectedRace, setSelectedRace] = useState(null);
    const [raceMode, setRaceMode] = useState("Safe");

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
          if (selectedRace) {
            const updateSelectedRace = filteredRaces.find(r => r.id === selectedRace.id);
            setSelectedRace(updateSelectedRace || null);
          }
        });
      }

      return () => {
        if (socket) {
        socket.off("race_update");
        }
      }
    }, [socket, selectedRace]);

    const setAsOngoing = async (raceId) => {
        const res = await fetch(`http://localhost:5000/api/races/start/${raceId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
        })

        const data = await res.json();

        if (res.ok) {
            console.log(data.message);
        } else {
            console.error(data.message);
        }
    }
    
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
                <table>
                    <thead>
                        <tr>
                            <th>Race</th>
                            <th>Race state</th>
                            <th>Timer</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Beachside sprint</td>
                            <td>{raceMode}</td>
                            <td>1:55</td>
                        </tr>
                    </tbody>
                </table>
                <div className="flagContainer">
                    <div className="controlFlags">
                        <button className="controlSafe" id="controlFlag" onClick={() => updateRaceMode("Safe")}>Safe</button>
                        <button className="controlHazard" id="controlFlag" onClick={() => updateRaceMode("Hazard")}>Hazard</button>
                        <button className="controlDanger" id="controlFlag" onClick={() => updateRaceMode("Danger")}>Danger</button>
                        <button className="controlFinish" id="controlFlag" onClick={() => updateRaceMode("Finish")}>Finish</button>
                    </div>
                </div>
            </div>

            <div className="bottomContainer">
                <div className="raceSessions">
                    <h2>Race Sessions</h2>
                    <table className="controlTable">
                        <thead className="controlThead">
                            <tr>
                                <th>Race Session</th>
                                <th>Race state</th>
                            </tr>
                        </thead>
                        <tbody className="racesTable">
                            {races.map((race) => (
                                <tr key={race.id} onClick={() => setSelectedRace(race)}>
                                    <td>{race.name}</td>
                                    <td>{race.state}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="lapTimes">
                    <h2>Lap times</h2>
                    <table className="controlTable">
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
                    </table>
                </div>

                {selectedRace && (
                    <div className="detailModal">
                        <div className="insideModal">
                            <h3>{selectedRace.name}</h3>
                            <p>Status: {selectedRace.state}</p>

                            <div>
                                <ol>
                                    {selectedRace.drivers.map((driver) => (
                                        <li
                                          className="driverItems"
                                          key={driver.id}
                                        >
                                          <span>{driver.driverName}</span>
                                        </li>
                                    ))}
                                </ol>

                                <button onClick={async () => {
                                    if (window.confirm("Are you sure you want to set this race as ongoing?")) {
                                        setAsOngoing(selectedRace.id);
                                    }
                                }}>
                                    Set as ongoing race
                                </button>
                            </div>
                            <div className="InsideCloseModal">
                                <button onClick={() => setSelectedRace(null)} className="closeButtonModal">
                                  Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>             
    );
}

export default Racecontrol;