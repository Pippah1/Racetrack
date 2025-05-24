import React, { useRef, useEffect, useState} from "react";
import "./Race-flags.css";
import { useSocket } from "../../../hooks/socket";

function Raceflags() {
    
    const divRef = useRef(null);
    const [displayedRace, setDisplayedRace] = useState(null);
    const [raceMode, setRaceMode] = useState("");

    const socket = useSocket();

    useEffect(() => {
        fetch("http://localhost:5000/api/races")
          .then(res => res.json())
          .then(races => {

            const pendingRace = races.find((race) => race.state === "ONGOING" || race.state === "STARTED" || race.state === "ENDRACE")

            if (pendingRace) {
                setDisplayedRace(pendingRace);
                setRaceMode(pendingRace.flag)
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
        document.body.classList.add('raceflags-page');
        
        return () => {
            document.body.classList.remove('raceflags-page');
        };
    }, []);

    const handleFullscreen = () => {
        if (divRef.current) {
            divRef.current.requestFullscreen();
        }
    };

    return (
        <div className="colorBody">        
            <div className="colorContainer">
                <header className="flagHeader">
                    <h2>Guest Race Flags</h2>
                    <button className="makeFull" onClick={handleFullscreen}>
                        Fullscreen
                    </button>
                </header>

                {displayedRace && (
                    <section className="flagSection">
                        <h3>Current Race Flag</h3>
                        <div id={`${raceMode}`} ref={divRef} className="flagBox"></div>
                    </section>
                )}

                {!displayedRace && (
                  <section className="flagSection">
                        <h3>No active race</h3>
                        <div id={`${raceMode}`} ref={divRef} className="flagBox"></div>
                    </section>
                )}

                <footer className="flagFooter">
                    <h2>Back to Homepage</h2>
                    <a href="/" className="link" target="_blank" rel="noopener noreferrer">
                        Homepage
                    </a>
                </footer>
            </div>
        </div>
    );
}

export default Raceflags;