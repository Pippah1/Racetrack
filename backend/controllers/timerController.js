const { getAllRaces: fetchAllRaces } = require('../models/raceModel');
const { addTimerToRace, resumeTimer, pauseTimer, getTimeFromDriver } = require('../models/timerModel');

const startTimer = (req, res) => {
  const { raceId } = req.params;
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) {
    return res.status(404).json({ message: "Race not found" });
  }

  race.timer = {
    elapsed: 0,
    duration: 10 * 60,
    state: "RUNNING"
  };

  const added = addTimerToRace(raceId, race.timer);

  if (added) {
    return res.status(200).json({ success: true, message: 'Race timer has been started' });
  } else {
    return res.status(404).json({ success: false, message: 'Failed to start timer.' });
  }
}

const timerStop = (req, res) => {

}

const timerResumed = (req, res) => {

}

const getTime = (req, res) => {
  const { raceId, driverId } = req.params;
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) {
    return res.status(404).json({ message: "Race not found" });
  }

  const driver = race.drivers.find((d) => d.id === parseInt(driverId, 10));

  if (!driver) {
    return res.status(404).json({ message: "Driver not found" });
  }

  if (!driver.laps) {
    driver.laps = {
      bestTime: null,
      lapcount: 0,
      lapTimes: [],
      lastTime: null,
    };
  }

  const lapInfo = getTimeFromDriver(raceId, driverId, driver.laps);

  if (lapInfo) {
    return res.status(200).json({ success: true, message: 'Driver laptime has been recorded.' });
  } else {
    return res.status(404).json({ success: false, message: 'Failed to get driver laptime.' });
  }
}

module.exports = { startTimer, timerStop, timerResumed, getTime };