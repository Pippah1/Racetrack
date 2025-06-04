import React, { useState, useEffect } from "react";
import "./Front-desk.css";
import { useSocket } from "../../../hooks/socket";
import AuthComponent from "../../auth/Authentication.jsx";
import Logout from "../../auth/Logout.jsx";

const FrontDesk = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [raceName, setRaceName] = useState("");
  const [races, setRaces] = useState([]);
  const [selectedRace, setSelectedRace] = useState(null);

  // New state for Info modal
  const [infoRace, setInfoRace] = useState(null);

  const [driverNameInput, setDriverNameInput] = useState("");
  const [selectEditDriver, setSelectEditDriver] = useState(null);
  const [driverEditInput, setDriverEditInput] = useState("");
  const [carNumberEditInput, setCarNumberEditInput] = useState(null);

  const socket = useSocket();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/races`)
      .then(res => res.json())
      .then(races => { 
        if (races.find(race => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE")) {
          setRaces([]);
        } else {
          setRaces(races);
        }
      })
      .catch(console.error);
  }, [socket]);

  useEffect(() => {
    if (socket) {
      socket.on("race_update", (updatedRaces) => {
        if (updatedRaces.find(race => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE")) {
          setRaces([]);
        } else {
          setRaces(updatedRaces);
          if (selectedRace) {
            const updateSelectedRace = updatedRaces.find(r => r._id === selectedRace._id);
            setSelectedRace(updateSelectedRace || null);
          }
        }
      });
    }

    return () => {
      if (socket) {
        socket.off("race_update");
      }
    }
  }, [socket, selectedRace]);

  const createRace = async () => {
    const name = raceName.trim();
    if (!name) return;
    await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/races/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setRaceName("");
  }

  const deleteRace = async (raceId) => {
    const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/races/delete/${raceId}`, {
      method:  "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (res.ok) {
      console.log(data.message);
    } else {
      console.error(data.message);
    }
  }

  const addDriver = async (raceId) => {
    const driverName = driverNameInput.trim();
    if (!driverName) return;
    const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/drivers/${raceId}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverName, raceId: raceId }),
    })

    const data = await res.json();

    if (res.ok) {
      console.log(data.message);
    } else {
      console.error(data.message);
    }

    setDriverNameInput("");
  }

  const editDriver = async (raceId, driverId) => {
    const newDriverName = driverEditInput.trim();
    const newCarNumber = carNumberEditInput || null;

    if (!newDriverName && !newCarNumber) return;
    if (isNaN(newCarNumber)) return;

    const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/drivers/${raceId}/edit/${driverId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newDriverName, newCarNumber }),
    })

    const data = await res.json();

    if (res.ok) {
      console.log(data.message);
    } else {
      console.error(data.message);
    }

    setCarNumberEditInput(null);
    setDriverEditInput("");
  }

  const deleteDriver = async (raceId, driverId) => {
    const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/drivers/${raceId}/delete/${driverId}`, {
      method: "DELETE",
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
        role="Receptionist"
        onAuthenticated={() => setIsAuthenticated(true)}
      />
    );
  }

  return (
    
    <div className="frontBody">
      <header className="controlHeader">
        <h1>Front Desk</h1>
        <Logout></Logout>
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
          <button className="addSession-button" onClick={() => {
            if (window.confirm("Are you sure you want to add a new race session?")) {
              createRace();
            }
          }
          }>
            Add race
          </button>
        </div>
      </div>

      <ol id="list-container">
        {races.map(race => (
          <li key={race._id} className="listItems">
            <span>{race.name}</span>
            <div className="listActions">
              <button
                className="infoButton"
                onClick={e => {
                  e.stopPropagation()
                  setInfoRace(race)
                }}
              >
                ℹ️
              </button>
              <button
                className="viewMoreButton"
                onClick={e => {
                  e.stopPropagation()
                  setSelectedRace(race)
                }}
              >
                Add Driver(s)
              </button>
              <button
                className="deleteButtons"
                onClick={e => {
                  e.stopPropagation()
                  if (window.confirm("Are you sure you want to delete this race?")) {
                    deleteRace(race._id)
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>


      {selectedRace && (
        <div className="detailModal">
          <div className="insideModal">
            <h3>{selectedRace.name}</h3>
            <p>{selectedRace.state}</p>
            <input
              id={`input-box-${selectedRace._id}`}
              value={driverNameInput}
              placeholder="Driver name"
              onChange={e => setDriverNameInput(e.target.value)}
            />
            <button onClick={() => addDriver(selectedRace._id)}
                    className="addDriverButton">
              Add driver
            </button>
            <div>
              <ol className="driver-List-container">
                {selectedRace.drivers.map((driver) => (
                  <li
                    className="driverItems"
                    key={driver._id}
                  >
                    <span>{driver.driverName}</span>

                    {selectEditDriver?._id !== driver._id &&(
                      <button
                        onClick={() => setSelectEditDriver(driver)}
                        className="editButton">
                        Edit
                      </button>
                    )}

                    {selectEditDriver?._id === driver._id && (
                      <div>
                        <input
                          id="driver-edit"
                          placeholder={driver.driverName}
                          onChange={(e) => setDriverEditInput(e.target.value)} 
                        />
                        <input 
                          id="driver-carnumber-edit"
                          placeholder={driver.carNumber}
                          onChange={(e) => setCarNumberEditInput(e.target.value)}
                        />
                        <button
                          onClick={() => {
                            editDriver(selectedRace._id, driver._id);
                            setSelectEditDriver(null);
                          }}
                        className="saveButton">
                          Save
                        </button>
                      </div>
                    )}

                    <button onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm("Are you sure you want to delete this driver?")) {
                        deleteDriver(selectedRace._id, driver._id);
                      }
                    }}
                            className="xDelete">
                      X
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="InsideCloseModal">
              <button onClick={() => setSelectedRace(null)} className="closeButtonModal">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {infoRace && (
        <div className="infoModal" onClick={() => setInfoRace(null)}>
          <div className="infoContent" onClick={e => e.stopPropagation()}>
            <h3>{infoRace.name}</h3>
            <p><em>{infoRace.state}</em></p>
            <p>Drivers: {infoRace.drivers.length}</p>
            <button className="closeInfoButton" onClick={() => setInfoRace(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FrontDesk;