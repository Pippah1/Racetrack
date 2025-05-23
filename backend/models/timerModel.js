const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

const addTimerToRace = (raceId, raceTimer) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) return null;

  const io = getIo();

  if (io) {
    io.emit("timer:start", {
      raceId,
      startTime: raceTimer.startTime,
      duration: raceTimer.duration
    });

    const timerInterval = setInterval(() => {
      raceTimer.duration--;
      raceTimer.elapsed++;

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

const getTimeFromDriver = (raceId, driverId, driverLaps) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));
  if (!race) return null;

  const driver = race.drivers.find((d) => d.id === parseInt(driverId, 10));
  if (!driver) return null;

  let laptime;

  if (!driverLaps.lastTime) {
    laptime = race.timer.elapsed;
  } else {
    laptime = race.timer.elapsed - driverLaps.lastTime;
  }

  driverLaps.lastTime = race.timer.elapsed;

  driverLaps.lapcount = (driverLaps.lapcount || 0) + 1;
  driverLaps.lapTimes = [...(driverLaps.lapTimes || []), laptime]
  driverLaps.bestTime = Math.min(...driverLaps.lapTimes);

  //console.log("lastTime:", driverLaps.lastTime);
  //console.log("elapsed:", race.timer.elapsed);
  //console.log("calculated lapTime:", laptime);
  //console.log("typeof race.timer.elapsed:", typeof race.timer.elapsed);
  
  const io = getIo();

  if (io) {
    io.emit("race_update", races);
  }

  return driverLaps;
}

module.exports = { addTimerToRace, getTimeFromDriver };

//const raceTimer = {
//    id: timerId++,
//    startTime: Date.now(),
//    lastTime: Date.now(),
//    remaining: 10,
//    duration: 10,
//    state: "RUNNING"
//};

//driver.laps = {
//  id: driver.id,
//  bestTime: null,
//  lapcount: 0,
//  lapTimes: [],
//  lastTime: null,
//}

//const newRace = {
//  id: raceIdCounter++,
//  name,
//  state: 'PENDING',
//  drivers: [],
//  flag: "",
//  laps: []
//};