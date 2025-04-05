import React from "react";
import "./Front-desk.css";
import { useState } from 'react';

const FrontDesk = () => {
    const [races, setRaces] = useState([]);
    const [raceSessionName, setRaceSessionName] = useState("");
    //const [driver, setDriver] = useState("");
    //const [carNumber, setCarNumber] = useState(null);

    const [selectedRace, setSelectedRace] = useState(null);

    function handleSessionInput(event) {
        setRaceSessionName(event.target.value);
    }

    function addRace() {

        const trimmedName = raceSessionName.trim();

        if (raceSessionName.trim() === "") {
            alert("No session name added!")
            return;
        }

        if (races.includes(trimmedName)) {
            alert("This session already exists!")
            return;
        }

        setRaces(t => [...t, raceSessionName]);
        setRaceSessionName("");
    }

    function deleteRace(index) {
        const updatedRaces = races.filter((_, i) => i !== index);
        setRaces(updatedRaces);
    }

    function toggleDetails(race) {
        setSelectedRace(race);
    }

    function editDetails() {

    }

    function closeModal() {
        setSelectedRace(null);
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
                    <input type="text" id="input-box" onChange={handleSessionInput}
                    placeholder="Add race session" value={raceSessionName} />
                    <button className="addSession-button" onClick={addRace}>Add</button>
                </div>
            </div>
            

            <ol id="list-container">
                {races.map((race, index) => 
                <li key={index} className="listItems" onClick={() => toggleDetails(race)}>
                    <span> {race} </span>
                    <button className="deleteButtons" onClick={() => deleteRace(index)}>
                        Delete race
                    </button>
                </li>
                )}
            </ol>

            {selectedRace &&(
                <div className="detailModal">
                    <div className="insideModal">
                        <span>Race details!</span>
                        <span> {selectedRace} </span>
                        <button onClick={editDetails}>Edit Race</button>
                        <button onClick={closeModal} className="closeButtonModal">Close</button>
                    </div>
                </div>
            )} 
   
        </div>
    );
};

export default FrontDesk;