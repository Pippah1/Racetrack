import React, { useEffect, useState } from 'react';
import './Leader-board.css';
import { useSocket } from "../../../hooks/socket";

function Leaderboard() {
    const [displayedRace, setDisplayedRace] = useState(null);
    const [raceMode, setRaceMode] = useState("");
    const [timeRemaining, setTimeRemaining] = useState(null);

    const socket = useSocket();

    useEffect(() => {
        fetch(`${process.env.REACT_APP_BACKEND_URL}/api/races`)
          .then(res => res.json())
          .then(races => {

            const pendingRace = races.find((race) => race.state === "STARTED" || race.state === "ENDRACE")
            const forTimer = races.find(race => race.state === "STARTED");
            if (forTimer?.timer) {
              setTimeRemaining(forTimer.timer.duration);
            } else {
              setTimeRemaining(null);
            }

            if (pendingRace) {
                setDisplayedRace(pendingRace);
                setRaceMode(pendingRace.flag);
            } else {
                setDisplayedRace(null);
                setRaceMode("Danger"); 
            }
            })
            .catch(console.error);
    }, [socket]);
        
    useEffect(() => {
      if (socket) {
        socket.on("race_update", (updatedRaces) => {
          const pendingRace = updatedRaces.find((race) => race.state === "STARTED" || race.state === "ENDRACE")
          if (pendingRace) {
            setDisplayedRace(pendingRace);
          } else {
            setDisplayedRace(null);
          }
        });
      }

      return () => {
        if (socket) {
          socket.off("race_update");
        }
      }
    }, [socket]);

    useEffect(() => {
      if (!socket) return;
    
      const handleRaceFlag = (flag) => {
        if (flag) {
          setRaceMode(`${flag}`);
        }
      }
  
      socket.on("race:flag", handleRaceFlag);
  
      return () => {
        socket.off("race:flag", handleRaceFlag);
      }
    }, [socket])

    useEffect(() => {
      if (!socket) return;
  
      const handleTimerUpdate = ({ raceId, remaining }) => {
        setTimeRemaining(remaining);
      };
  
      socket.on("timer:update", handleTimerUpdate);
  
      return () => { socket.off("timer:update", handleTimerUpdate); };
    }, [socket])
    

  return (
    <div className="leaderboard-container">
      <h1>Race Leaderboard</h1>
      <table className="leaderboard-table">
        <thead>
            <tr>
              <th>Position</th>
              <th>Driver</th>
              <th>Car #</th>
              <th>Lap(S)</th>
              <th>Fastest Lap</th>
            </tr>
        </thead>

        <tbody>
            {displayedRace && (
                [...displayedRace.drivers]
                  .sort((a, b) => {
                    // Parse lap times as floats, treat missing/invalid as Infinity
                    const aTime = parseFloat(a.laps?.bestTime);
                    const bTime = parseFloat(b.laps?.bestTime);
                    const aValid = !isNaN(aTime);
                    const bValid = !isNaN(bTime);
                    if (!aValid && !bValid) return 0;
                    if (!aValid) return 1;
                    if (!bValid) return -1;
                    return aTime - bTime;
                  })
                  .map((driver, index) => (
                    <tr key={`${driver.driverName}-${index}`}>
                      <td>{index + 1}</td>
                      <td>{driver.driverName}</td>
                      <td>{driver.carNumber}</td>
                      <td>{driver.laps?.lapcount ?? "-"}</td>
                      <td>{driver.laps?.bestTime ?? "-"}</td>
                    </tr>
                ))
            )}
        </tbody>
      </table>

      {displayedRace && (
        <div>
          <section className="flagSection">
              <h3>Current Race Flag</h3>
              <div id={`${raceMode}`} className="flagBox"></div>
          </section>

          <h2>
            Time left: {timeRemaining !== null
            ? `${Math.floor(timeRemaining / 60).toString().padStart(2, "0")}:${(timeRemaining % 60).toString().padStart(2, "0")}`
            : "Not started"}
          </h2>
        </div>
      )}

    </div>
  );
}

export default Leaderboard;