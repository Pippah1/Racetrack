import "./Race-countdown.css";
import { useSocket } from "../../../hooks/socket";
import React, { useState, useEffect } from "react";

function Racecountdown() {
    const socket = useSocket();

    const [countdownTime, setCountDownTime] = useState(null);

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


    return <h2>{countdownTime !== null ? countdownTime : ""}</h2>;
}

export default Racecountdown;