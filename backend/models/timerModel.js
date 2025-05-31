const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

const timers = {};

const addTimerToRace = (raceId, raceTimer) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) return null;

  const io = getIo();

  if (io) {
    const countdownSeconds = 3;
    let countdown = countdownSeconds;

    const countdownInterval = setInterval(() => {
      io.emit("race:countdown", countdown);
      countdown--;

      if (countdown < 0) {
        clearInterval(countdownInterval);
        io.emit("race:countdown", "Go!");

        race.timer = raceTimer;
        io.emit("timer:start", raceTimer.duration);

        const timerInterval = setInterval(() => {
          raceTimer.duration--;
          raceTimer.elapsed++;

          io.emit("timer:update", {
            raceId,
            remaining: raceTimer.duration,
          });

          if (raceTimer.duration <= 0) {
            clearInterval(timerInterval);

            race.state = 'ENDRACE';
            race.flag = "Finish";
            race.timer.state = "FINISHED";

            io.emit("timer:end", race.flag);
            io.emit("race_update", races);
          }
        }, 1000);

        timers[raceId] = {
          interval: timerInterval,
          timer: raceTimer,
        };
      }
    }, 1000);
  }

  return raceTimer;
};

const pauseTimer = (raceId) => {
  const timerEntry = timers[raceId];
  if (!timerEntry || timerEntry.timer.state === "PAUSED") return null;

  clearInterval(timerEntry.interval);
  timerEntry.timer.state = "PAUSED";

  const io = getIo();

  if (io) {
    io.emit("timer:pause", raceId);
  }

  return true;
}

const resumeTimer = (raceId) => {
  const timerEntry = timers[raceId];
  if (!timerEntry || timerEntry.timer.state === "RUNNING") return null;

  const timer = timerEntry.timer;
  const io = getIo();
  const races = fetchAllRaces();
  const race = races.find(r => r.id === parseInt(raceId, 10));

  if (!io || !race) return null;

  const newInterval = setInterval(() => {
    timer.duration--;
    timer.elapsed++;
    io.emit("timer:update", {
      raceId,
      remaining: timer.duration,
    });

    if (timer.duration <= 0) {
        clearInterval(newInterval);

        race.state = 'ENDRACE';
        race.flag = "Finish";
        race.timer.state = "FINISHED";

        io.emit("timer:end", race.flag)
        io.emit("race_update", races);
      }
  }, 1000)

  timerEntry.interval = newInterval;
  timerEntry.timer.state = "RUNNING";

  io.emit("timer:resume", { raceId });

  return true;
}

const endTimer = (raceId) => {
  //THIS NEEDED FOR THE FINISH FLAG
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

module.exports = { timers, addTimerToRace, resumeTimer, pauseTimer, getTimeFromDriver };

//const raceTimer = {
//    elapsed: 0,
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