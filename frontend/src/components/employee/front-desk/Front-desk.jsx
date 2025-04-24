import React, { useEffect } from "react";
import "./Front-desk.css";
import { useState } from 'react';
import { useSocket } from "../../../hooks/socket";

const FrontDesk = () => {
    const [raceName, setRaceName] = useState("");
    const [races, setRaces] = useState([]);
    const [selectedRace, setSelectedRace] = useState(null);
    const socket = useSocket();

    useEffect(() => {
      fetch("http://localhost:5000/api/races")
        .then(res => res.json())
        .then(setRaces)
        .catch(console.error);
    }, [socket]);

    useEffect(() => {
      if (socket) {
        console.log("Socket connected:", socket.id);
        socket.on("race_update", (updatedRaces) => {
          setRaces(updatedRaces);
        });
      }

      return () => {
        if (socket) {
        socket.off("race_update");
        }
      };
    }, [socket]);

    const createRace = async () => {
        const name = raceName.trim();
        if (!name) return;
        await fetch("http://localhost:5000/api/races/create", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({ name }),
        });
        setRaceName("");
    }

    function deleteRace(index) {
        setRaces(races.filter((_, i) => i !== index)); //vaja teha et deletib ka
    }

    return (
        <div className="frontBody">
            <header className="controlHeader">
                <h1>Front Desk</h1>
                <a href="/" className="homeLink">🏠 Homepage</a>
            </header>

            <div className="frontRaceAdd">
                <h1>Add new race session</h1>
                <div>
                    <input
                        id="input-box"
                        value={raceName}
                        placeholder="Race name"
                        onChange={e => setRaceName(e.target.value)}
                    />
                    <button className="addSession-button" onClick={createRace}>
                        Add race
                    </button>
                </div>
            </div>
            
            <ol id="list-container">
                {races.map((race, index) => (
                  <li
                    key={race.id}
                    className="listItems"
                    onClick={() => setSelectedRace(race)}
                  >
                    <span>{race.name}</span>
                    <button
                      className="deleteButtons"
                      onClick={(e) => {
                        e.stopPropagation(); // so it doesn't open modal
                        deleteRace(race.id);
                      }}
                    >
                      Delete
                    </button>
                  </li>
                ))}
            </ol>
            

            {selectedRace && (
                <div className="detailModal">
                  <div className="insideModal">
                    <h3>{selectedRace.name}</h3>
                    <p>Status: {selectedRace.state}</p>
                    <button onClick={() => setSelectedRace(null)} className="closeButtonModal">
                      Close
                    </button>
                  </div>
                </div>
            )} 
   
        </div>
    );
};

export default FrontDesk;