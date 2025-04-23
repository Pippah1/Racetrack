import React, { useEffect } from "react";
import "./Front-desk.css";
import { useState } from 'react';

const FrontDesk = () => {
    const [raceName, setRaceName] = useState("");
    const [races, setRaces] = useState([]);
    const [selectedRace, setSelectedRace] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/api/races")
            .then(res => res.json())
            .then(setRaces)
            .catch(console.error);
    }, []);

    const createRace = async () => {
        const name = raceName.trim();
        if (!name) return;
        const res = await fetch("http://localhost:5000/api/races/create", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({ name }),
        });
        if (res.ok) {
            const newRace = await res.json();
            setRaces(prev => [...prev, newRace]);
            setRaceName("");
        } else {
            console.error("Failed to create race");
        }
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
                        deleteRace(index);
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