import React, { useEffect, useState } from 'react';
import './Leader-board.css';
import { useSocket } from "../../../hooks/socket";

function Leaderboard() {
    const [displayedRace, setDisplayedRace] = useState(null);

    const socket = useSocket();

    useEffect(() => {
        fetch("http://localhost:5000/api/races")
          .then(res => res.json())
          .then(races => {

            const pendingRace = races.find((race) => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE")

            if (pendingRace) {
                setDisplayedRace(pendingRace);
            } else {
                setDisplayedRace(null);
            }
            })
            .catch(console.error);
    }, [socket]);
        
    useEffect(() => {
      if (socket) {
        socket.on("race_update", (updatedRaces) => {
          const pendingRace = updatedRaces.find((race) => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE")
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

  return (
    <div className="leaderboard-container">
      <h1>Race Leaderboard</h1>
      <table className="leaderboard-table">
        <thead>
            <tr>
              <th>Position</th>
              <th>Driver</th>
              <th>Car #</th>
              <th>Laps</th>
              <th>Fastest Lap (s)</th>
            </tr>
        </thead>

        <tbody>
            {displayedRace && (
                displayedRace.drivers.map((driver, index) => (
                    <tr key={`${driver.driverName}-${index}`}>
                      <td>{index + 1}</td>
                      <td>{driver.driverName}</td>
                      <td>{driver.carNumber}</td>
                      <td>NOT DONE YET</td>
                      <td>
                        NOT DOINGNESS YET
                      </td>
                    </tr>
                ))
            )}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;