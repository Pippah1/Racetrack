import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import FrontDesk from './components/FrontDesk';
import RaceControl from './components/RaceControl';
import LapLineTracker from './components/LapLineTracker';
import LeaderBoard from './components/LeaderBoard';
import NextRace from './components/NextRace';
import RaceCountdown from './components/RaceCountdown';
import RaceFlags from './components/RaceFlags';

const App = () => (
    <Router>
        <Switch>
            <Route path="/front-desk" component={FrontDesk} />
            <Route path="/race-control" component={RaceControl} />
            <Route path="/lap-line-tracker" component={LapLineTracker} />
            <Route path="/leader-board" component={LeaderBoard} />
            <Route path="/next-race" component={NextRace} />
            <Route path="/race-countdown" component={RaceCountdown} />
            <Route path="/race-flags" component={RaceFlags} />
        </Switch>
    </Router>
);

export default App;