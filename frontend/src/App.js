import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Frontdesk from "./components/employee/front-desk/Front-desk";
import Leaderboard from "./components/guest/leader-board/Leader-board";
import Nextrace from "./components/guest/next-race/Next-race";
import Racecountdown from "./components/guest/race-countdown/Race-countdown";
import Raceflags from "./components/guest/race-flags/Race-flags";
import Laplinetracker from "./components/employee/lap-line tracker/Lap-line tracker";
import Racecontrol from "./components/employee/race-control/Race-control";
import Welcome from "./components/Welcome-page";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Welcome />} />
                <Route path="/front-desk" element={<Frontdesk />} />
                <Route path="/race-control" element={<Racecontrol />} />
                <Route path="/lap-line-tracker" element={<Laplinetracker />} />
                <Route path="/leader-board" element={<Leaderboard />} />
                <Route path="/next-race" element={<Nextrace />} />
                <Route path="/race-countdown" element={<Racecountdown />} />
                <Route path="/race-flags" element={<Raceflags />} />
            </Routes>
        </Router>
    );
}

export default App;