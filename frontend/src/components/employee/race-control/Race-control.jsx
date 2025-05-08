import React, { useState, useEffect } from "react";
import { useSocket } from "../../../hooks/socket";
import "./Race-control.css";

const Racecontrol = () => {

    const [races, setRaces] = useState([]);
    const [selectedRace, setSelectedRace] = useState(null);
    const [raceMode, setRaceMode] = useState("Safe");
    const [ongoingRace, setOngoingRace] = useState (null);

    const socket = useSocket();

    useEffect(() => {
      fetch("http://localhost:5000/api/races")
        .then(res => res.json())
        .then(races => {
          const activeRaces = races.filter(race => race.state !== "FINISHED");
          setRaces(activeRaces);

          const ongoing = races.find(race => race.state === "ONGOING");

          if (ongoing) {
            setOngoingRace(ongoing);
          } else {
            setOngoingRace(null);
          }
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

          const ongoing = updatedRaces.find(race => race.state === "ONGOING");
          setOngoingRace(ongoing || null);
        });
      }

      return () => {
        if (socket) {
        socket.off("race_update");
        }
      }
    }, [socket, selectedRace]);

    const setAsOngoing = async (raceId) => {

        const findOngoing = races.find((race) => race.state === "ONGOING");
        if (findOngoing) {
            alert("There is already a race ongoing!")
            return;
        }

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

            {!ongoingRace && (
                <div className="controlRace"> 
                    <h1>No ongoing race</h1> 
                </div>
            )}

            {ongoingRace && (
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
                                <td>{ongoingRace.name}</td>
                                <td>{raceMode}</td>
                                <td>TIMER NOT DONE</td>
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
            )}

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

                {!ongoingRace && (
                    <div className="lapTimes">
                        <h2>Lap times</h2>
                        <h1>No ongoing race</h1>
                    </div>
                )}

                {ongoingRace && (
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
                                {ongoingRace.drivers.map((driver) => (
                                <tr key={driver.id}>
                                    <td>{driver.driverName}</td>
                                    <td>POLE VALMA</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}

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