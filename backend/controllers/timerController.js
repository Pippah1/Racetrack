const { getAllRaces: fetchAllRaces } = require('../models/raceModel');
const { addTimerToRace } = require('../models/timerModel');

let timerId = 5000;

const startTimer = (req, res) => {
    const { raceId } = req.params;
    const races = fetchAllRaces();
    const race = races.find((r) => r.id === parseInt(raceId, 10));

    if (!race) {
        return res.status(404).json({ message: "Race not found" });
    }

    const raceTimer = {
      id: timerId++,
      startTime: Date.now(),
      endtime: null,
      remaining: 10,
      duration: 10 * 60,
      state: "RUNNING"
    };

    const added = addTimerToRace(raceId, raceTimer);

    if (added) {
    return res.status(200).json({ success: true, message: 'Race timer has been started' });
  } else {
    return res.status(404).json({ success: false, message: 'Failed to start timer.' });
  }
}

module.exports = { startTimer };