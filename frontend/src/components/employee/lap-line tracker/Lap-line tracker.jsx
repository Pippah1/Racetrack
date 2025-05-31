import React, { useState, useEffect } from "react";
import "./Lap-line tracker.css";
import { useSocket } from "../../../hooks/socket";
import AuthComponent from "../../auth/Authentication.jsx";
import Logout from "../../auth/Logout.jsx";

function Laplinetracker() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [displayedRace, setDisplayedRace] = useState(null);

    const socket = useSocket();

    useEffect(() => {
        fetch(`${process.env.REACT_APP_SERVER_URL}/api/races`)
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

    const getLapTime = async (raceId, driverId) => {
      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/timer/laptime/${raceId}/${driverId}`, {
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

    if (!isAuthenticated) {
      return (
        <AuthComponent
          role="LapLineObserver"
          onAuthenticated={() => setIsAuthenticated(true)}
        />
      );
    }

    return (
      <div className="leaderboard-container">
        <Logout />
        <h1>Lap-line tracker</h1>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Position</th>
              <th>Driver</th>
              <th>Car #</th>
              <th>Lap button</th>
              <th>ALL DRIVER LAP INFO</th>
            </tr>
          </thead>
          <tbody>
            {displayedRace &&
              displayedRace.drivers.map((driver, index) => (
                <tr key={`${driver.driverName}-${index}`}>
                  <td>{index + 1}</td>
                  <td>{driver.driverName}</td>
                  <td>{driver.carNumber}</td>
                  <td>
                    <button
                      className="lap-time-button"
                      onClick={() => getLapTime(displayedRace.id, driver.id)}
                    >
                      Lap time
                    </button>
                  </td>
                  <td>
                    <div>Best: {driver.laps?.bestTime ?? "—"}</div>
                    <div>Count: {driver.laps?.lapcount ?? 0}</div>
                    <div>
                      Times:{" "}
                      {(driver.laps?.lapTimes?.length
                        ? driver.laps.lapTimes.join(", ")
                        : "—")}
                    </div>
                    <div>Last: {driver.laps?.lastTime ?? "—"}</div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    );
}

export default Laplinetracker;