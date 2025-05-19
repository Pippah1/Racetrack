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
      raceTimer.duration--;

      io.emit("timer:update", {
        raceId,
        remaining: raceTimer.duration,
      });

      if (raceTimer.duration <= 0) {
        //RACE STATE GOES TO FINISHED, STORE TIMER IN THE RACEID, FLAG ALSO IS FINISHED THEN, NEED A FINAL END SESSION BUTTON FOR "COMPLETE"

        race.state = 'ENDRACE';
        race.flag = "Finish";

        io.emit("timer:end", race.flag)

        io.emit("race_update", races);
        clearInterval(timerInterval);
      }
    }, 1000);
  }
  return raceTimer;
}

const getTimeFromDriver = (raceId, driverId) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));
  const driver = race.find((d) => d.id === parseInt(driverId, 10));

  if (!race || !driver) {
    return null;
  }

  
}

module.exports = { addTimerToRace, getTimeFromDriver };

//const newRace = {
//        id: raceIdCounter++,
//        name,
//        state: 'PENDING',
//        drivers: [],
//        flag: "",
//        laps: []
//    };