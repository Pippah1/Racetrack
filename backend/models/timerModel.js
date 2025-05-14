const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

//const raceTimer = {
//    id: timerId++,
//    startTime: Date.now(),
//    endtime: null,
//    remaining: 10,
//    duration: 10,
//    state: "RUNNING"
//};

const addTimerToRace = (raceId, raceTimer) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) {
    return null;
  }

  race.timer.push(raceTimer);

  const io = getIo();

  if (io) {
    io.emit("timer:start", {
      raceId,
      startTime: raceTimer.startTime,
      duration: raceTimer.duration
    });

    const timerInterval = setInterval(() => {
      
      //const minutes = Math.floor(raceTimer.duration / 60);
      //let seconds = raceTimer.duration % 60;

      raceTimer.duration--;

      io.emit("timer:update", {
        raceId,
        remaining: raceTimer.duration,
      });

      if (raceTimer.duration <= 0) {
        io.emit("timer:end", raceId)
      }
    }, 1000);
  }
  return raceTimer;
}

module.exports = { addTimerToRace };