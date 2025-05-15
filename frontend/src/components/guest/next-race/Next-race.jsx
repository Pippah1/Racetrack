import React, { useState, useEffect } from "react";
import "./Next-race.css";
import { useSocket } from "../../../hooks/socket";

function Nextrace() {
    const [displayedRace, setDisplayedRace] = useState(null);

    const socket = useSocket();

    useEffect(() => {
        fetch("http://localhost:5000/api/races")
          .then(res => res.json())
          .then(races => {

            const pendingRace = races.find((race) => race.state === "PENDING")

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
            const pendingRace = updatedRaces.find((race) => race.state === "PENDING")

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
        <div className="next-race">
            {displayedRace ? (
              <div>
                <h2>Next Race</h2>
                <p>{displayedRace.name}</p>
                <p>Status: {displayedRace.state}</p>
              </div>) : (<p>No upcoming races.</p>)
            }
            {displayedRace && (
                <ol>
                    {displayedRace.drivers.map((driver) => (
                        <li key={driver.id}>
                            <span>{driver.driverName}</span>
                            <span>{driver.carNumber}</span>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}

export default Nextrace;