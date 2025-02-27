import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Hello from "./components/employee/front-desk/Front-desk";
import Bye from "./components/employee/race-control/Race-control"
import Oneee from "./components/employee/lap-line tracker/Lap-line tracker";
import Wassup from "./components/Welcome-page";
import Leaderboard from "./components/guest/leader-board/Leader-board";
import Nextrace from "./components/guest/next-race/Next-race";
import Racecountdown from "./components/guest/race-countdown/Race-countdown";
import Raceflags from "./components/guest/race-flags/Race-flags";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Wassup />} />
                <Route path="/front-desk" element={<Hello />} />
                <Route path="/race-control" element={<Bye />} />
                <Route path="/lap-line-tracker" element={<Oneee />} />
                <Route path="/leader-board" element={<Leaderboard />} />
                <Route path="/next-race" element={<Nextrace />} />
                <Route path="/race-countdown" element={<Racecountdown />} />
                <Route path="/race-flags" element={<Raceflags />} />
            </Routes>
        </Router>
    );
}

export default App;