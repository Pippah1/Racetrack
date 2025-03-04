import React from "react";
import "./Welcome-page.css";

function Welcome() {
    return (
        <div className="container">
            <div>
                <h2>Welcome to the Home Page!</h2>
                <h3>Employee pages</h3>
                <a href="/front-desk" className="link" target="_blank">Front Desk</a>
                <a href="/lap-line-tracker" className="link" target="_blank">Lap Line Tracker</a>
                <a href="/race-control" className="link" target="_blank">Race Control</a>
            </div>
            <div>
                <h3>Guest pages</h3>
                <a href="/leader-board" className="link" target="_blank">Leader-Board</a>
                <a href="/next-race" className="link" target="_blank">Next Race</a>
                <a href="/race-countdown" className="link" target="_blank">Race Countdown</a>
                <a href="/race-flags" className="link" target="_blank">Race Flags</a>
            </div>
        </div>
    );
}

export default Welcome;
