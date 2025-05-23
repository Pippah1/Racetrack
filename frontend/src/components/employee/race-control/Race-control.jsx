import React, { useState, useEffect } from "react";
import { useSocket } from "../../../hooks/socket";
import "./Race-control.css";

const Racecontrol = () => {

  const [races, setRaces] = useState([]);
  const [selectedRace, setSelectedRace] = useState(null);
  const [raceMode, setRaceMode] = useState("");
  const [activeRace, setActiveRace] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(null);

  const [startButton, setStartButton] = useState(null);
  const [mainButtons, setMainButtons] = useState(null);
  const [endButton, setEndButton] = useState(null);

  const socket = useSocket();

  useEffect(() => {
    fetch("http://localhost:5000/api/races")
      .then(res => res.json())
      .then(races => {
        const activeRaces = races.filter(race => race.state !== "COMPLETED");
        setRaces(activeRaces);

        const buttonForStart = activeRaces.find(race => race.state === "ONGOING");
        setStartButton(buttonForStart || null);

        const buttonsForMain = activeRaces.find(race => race.state === "STARTED");
        setMainButtons(buttonsForMain || null);

        const buttonForEnd = activeRaces.find(race => race.state === "ENDRACE");
        setEndButton(buttonForEnd || null);

        const runningRace = activeRaces.find(race => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE");
        setActiveRace(runningRace || null);
      })
      .catch(console.error);
  }, [socket]);

  useEffect(() => {
    if (socket) {
      socket.on("race_update", (updatedRaces) => {
        const filteredRaces = updatedRaces.filter(race => race.state !== "COMPLETED");
        setRaces(filteredRaces);

        const buttonForStart = filteredRaces.find(race => race.state === "ONGOING");
        setStartButton(buttonForStart || null);

        const buttonsForMain = filteredRaces.find(race => race.state === "STARTED");
        setMainButtons(buttonsForMain || null);

        const buttonForEnd = filteredRaces.find(race => race.state === "ENDRACE");
        setEndButton(buttonForEnd || null);

        if (selectedRace) {
          const updateSelectedRace = filteredRaces.find(r => r.id === selectedRace.id);
          setSelectedRace(updateSelectedRace || null);
        }

        const runningRace = updatedRaces.find(race => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE");
        setActiveRace(runningRace || null);
      });
    }

    return () => {
      if (socket) {
        socket.off("race_update");
      }
    }
  }, [socket, selectedRace]);

  useEffect(() => {
    if (!socket) return;

    const handleRaceStart = async (raceId) => {
      const startTimer = async () => {
        const res = await fetch(`http://localhost:5000/api/timer/start/${raceId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (res.ok) {
          console.log(data.message);
        } else {
          console.error(data.message);
        }
      };

      startTimer();
    };

    socket.on("race:start", handleRaceStart);

    return () => {
      socket.off("race:start", handleRaceStart);
    }
  }, [socket])

  useEffect(() => {
    if (!socket) return;

    const handleTimerUpdate = ({ raceId, remaining }) => {
      setTimeRemaining(remaining);
    };

    

    const handleTimerStop = async (raceId) => {
      
    };

    const handleTimerEnd = ( flag ) => {
      setRaceMode(flag);
    };

    socket.on("timer:update", handleTimerUpdate);
    socket.on("timer:stop", handleTimerStop);
    socket.on("timer:end", handleTimerEnd);

    return () => {
    socket.off("timer:update", handleTimerUpdate);
    socket.off("timer:stop", handleTimerStop);
    socket.off("timer:end", handleTimerEnd);
    };
  }, [socket])

  useEffect(() => {
    if (!socket) return;
 
    const handleRaceFlag = ( flag ) => {
      if (flag) {
        setRaceMode(`${flag}`);
      }
    }

    socket.on("race:flag", handleRaceFlag);

    return () => {
      socket.off("race:flag", handleRaceFlag);
    }
  }, [socket])

  const setAsOngoing = async (raceId) => {
    const findOngoing = races.find((race) => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE");
    if (findOngoing) {
      alert("There is already a race ongoing!")
      return;
    }

    const res = await fetch(`http://localhost:5000/api/races/ongoing/${raceId}`, {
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

  const setAsStarted = async (raceId) => {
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

  const setAsCompleted = async (raceId) => {
    const res = await fetch(`http://localhost:5000/api/races/complete/${raceId}`, {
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

  const updateRaceMode = async (raceStatus, raceId) => {
    if (raceMode === raceStatus) {
      alert(`Race mode has already been set to ${raceStatus}!`)
      return;
    }
    const res = await fetch(`http://localhost:5000/api/races/flag/${raceId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ raceStatus }),
    })

    const data = await res.json();

    if (res.ok) {
      console.log(data.message);
    } else {
      console.error(data.message);
    }
  }

  return (
    <div className="controlBody" data-state={raceMode.toLowerCase()}>
      <header className="controlHeader">
        <h1>Race Control</h1>
        <a href="/" className="homeLink">🏠 Homepage</a>
      </header>

      {!activeRace && (
        <div className="controlRace card">
          <h1>No ongoing race</h1>
        </div>
      )}

      {activeRace && (
        <div className="controlRace card">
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
              <td>{activeRace.name}</td>
              <td>{raceMode}</td>
              <td>Time left: {timeRemaining !== null
                ? `${Math.floor(timeRemaining / 60).toString().padStart(2, "0")}:${(timeRemaining % 60).toString().padStart(2, "0")}`
                : "Not started"}
              </td>
            </tr>
            </tbody>
          </table>
          <div className="flagContainer">
            <div className="controlFlags">
              {startButton && (<button onClick={async () => setAsStarted(activeRace.id)}>START RACE!!!!!!!!!</button>)}

              {mainButtons && (
                <>
                  <button className="controlSafe" id="controlFlag" onClick={() => updateRaceMode("Safe", activeRace.id)}>Safe</button>
                  <button className="controlHazard" id="controlFlag" onClick={() => updateRaceMode("Hazard", activeRace.id)}>Hazard</button>
                  <button className="controlDanger" id="controlFlag" onClick={() => updateRaceMode("Danger", activeRace.id)}>Danger</button> 
                  <button className="controlFinish" id="controlFlag" onClick={() => updateRaceMode("Finish", activeRace.id)}>Finish</button>
                </>
              )}

              {endButton && (<button onClick={async () => setAsCompleted(activeRace.id)}>END RACE SESSION!!!!</button>)}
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
              <th></th>
            </tr>
            </thead>
            <tbody className="racesTable">
            {races.map(race => (
              <tr key={race.id}>
                <td>{race.name}</td>
                <td>{race.state}</td>
                <td>
                  <button
                    className="raceInfoButton"
                    onClick={() => setSelectedRace(race)}
                    aria-label={`Details for ${race.name}`}
                  >
                    ℹ️
                  </button>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>


        {!activeRace && (
          <div className="lapTimes">
            <h2>Lap times</h2>
            <h1>No ongoing race</h1>
          </div>
        )}

        {activeRace && (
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
              {activeRace.drivers.map((driver) => (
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
          <div className="raceDetailModal">
            <div className="raceInsideModal">
              <h3>{selectedRace.name}</h3>
              <p>{selectedRace.state}</p>

              <div>
                <ol>
                  {selectedRace.drivers.map((driver) => (
                    <li
                      className="raceDriverItems"
                      key={driver.id}
                    >
                      <span>{driver.driverName}</span>
                    </li>
                  ))}
                </ol>

                <button
                  className="confirm"
                  onClick={async () => {
                    if (window.confirm("Are you sure you want to set this race as ongoing?")) {
                      setAsOngoing(selectedRace.id);
                    }
                  }}
                >
                  Set as ongoing race
                </button>

                <button
                  className="closeButtonModal"
                  onClick={() => setSelectedRace(null)}
                >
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