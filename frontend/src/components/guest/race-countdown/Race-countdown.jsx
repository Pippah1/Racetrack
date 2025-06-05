import "./Race-countdown.css";
import { useSocket } from "../../../hooks/socket";
import React, { useState, useEffect } from "react";

function Racecountdown() {
    const socket = useSocket();

    const [countdownTime, setCountDownTime] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(null);

    //io.emit("race:countdown", countdown);

    useEffect(() => {
        if (!socket) return;

        const handleRaceCountdown = (countdown) => {
            setCountDownTime(countdown);
        };
    
        socket.on("race:countdown", handleRaceCountdown);   
        
        return () => {
            if (socket) {
              socket.off("race_update");
            }
        }
    }, [socket]);

    useEffect(() => {
      if (!socket) return;
  
      const handleTimerUpdate = ({ raceId, remaining }) => {
        setTimeRemaining(remaining);
      };
  
      socket.on("timer:update", handleTimerUpdate);
  
      return () => { socket.off("timer:update", handleTimerUpdate); };
    }, [socket])


    return (
    <div>
        <h2>{countdownTime !== null ? countdownTime : ""}</h2>
        <h2>
            Time left: {timeRemaining !== null
            ? `${Math.floor(timeRemaining / 60).toString().padStart(2, "0")}:${(timeRemaining % 60).toString().padStart(2, "0")}`
            : "Not started"}
        </h2>
    </div>
    );
}

export default Racecountdown;