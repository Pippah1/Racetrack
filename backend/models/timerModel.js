const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

const addTimerToRace = (raceId, raceTimer) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) {
    return null;
  }

  race.timer.push(raceTimer);

  const io = getIo();

  if (io) {
    io.emit("timer:start", races);
  }
  
  return raceTimer;
}

module.exports = { addTimerToRace };