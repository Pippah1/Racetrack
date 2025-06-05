const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceService');
const Race = require('../models/Race');

const timerIntervals = new Map();

const serverRestartCheck = async() => {
  const runningRaces = await Race.find({ 'timer.state': 'RUNNING' });

  for (const race of runningRaces) {
    await resumeTimer(race._id);
  }
}

const addTimerToRace = async (raceId) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Race not found');

  race.timer.state = 'RUNNING';
  await race.save();

  const io = getIo();
  if (!io) return false;

  let countdown = 3;

  const countdownInterval = setInterval(() => {
    io.emit("race:countdown", countdown);
    countdown--;

    if (countdown < 0) {
      clearInterval(countdownInterval);
      io.emit("race:countdown", "Go!");

      io.emit("timer:start", race.timer.duration);

      const timerInterval = setInterval(async () => {
        race.timer.duration--;
        race.timer.elapsed++;

        io.emit("timer:update", {
          raceId,
          remaining: race.timer.duration,
        });

        try {
          await Race.findByIdAndUpdate(
            raceId,
            {
              $set: {
                'timer.duration': race.timer.duration,
                'timer.elapsed': race.timer.elapsed,
              }
            }
          );
        } catch (err) {
          console.error('Failed to update timer in DB:', err);
        }

        if (race.timer.duration <= 0) {
          clearInterval(timerInterval);

          race.state = 'ENDRACE';
          race.flag = 'Finish';
          race.timer.state = 'FINISHED';
          race.markModified('timer');

          await race.save();

          io.emit("timer:end", race.flag);

          const races = await Race.find().lean();
          io.emit("race_update", races);
        }
      }, 1000);
      timerIntervals.set(raceId, timerInterval);
    }
  }, 1000);
  
  return true;
};

const pauseTimer = async (raceId) => {
  const intervalId = timerIntervals.get(raceId);
  if (intervalId) {
    clearInterval(intervalId);
    timerIntervals.delete(raceId);
  }

  const race = await Race.findById(raceId);
  if (!race || !race.timer || race.timer.state === 'PAUSED') return null;

  race.timer.state = 'PAUSED';
  await race.save();

  const io = getIo();
  if (io) io.emit("timer:pause", raceId);

  return true;
}

const resumeTimer = async (raceId) => {
  if (timerIntervals.has(raceId)) return null;
  
  const race = await Race.findById(raceId);
  if (!race || !race.timer) return null;

  const io = getIo();
  if (!io) return false;

  race.timer.state = 'RUNNING';
  await race.save();

  const intervalId = setInterval(async () => {
    const race = await Race.findById(raceId);
    if (!race || race.timer.state !== 'RUNNING') {
      clearInterval(intervalId);
      timerIntervals.delete(raceId);
      return;
    }

    race.timer.duration--;
    race.timer.elapsed++;
    await race.save();

    io.emit("timer:update", {
      raceId,
      remaining: race.timer.duration,
    });

    if (race.timer.duration <= 0) {
      clearInterval(intervalId);
      timerIntervals.delete(raceId);

      race.state = 'ENDRACE';
      race.flag = 'Finish';
      race.timer.state = 'FINISHED';
      await race.save();

      io.emit("timer:end", race.flag);
      const races = await Race.find().lean();
      io.emit("race_update", races);
    }
  }, 1000);

  timerIntervals.set(raceId, intervalId);

  io.emit("timer:resume", { raceId });

  return true;
}

const getTimeFromDriver = async (raceId, driverId) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Race not found');

  const driver = race.drivers.find((d) => d._id.toString() === driverId);
  if (!driver) throw new Error('Driver not found');

  if (!driver.laps || !Array.isArray(driver.laps.lapTimes) || typeof driver.laps.lapcount !== 'number') {
    driver.laps = {
      bestTime: null,
      lapcount: 0,
      lapTimes: [],
      lastTime: null,
    };
  }

  let laptime;
  if (driver.laps.lastTime == null) {
    laptime = race.timer.elapsed;
  } else {
    laptime = race.timer.elapsed - driver.laps.lastTime;
  }

  driver.laps.lastTime = race.timer.elapsed;
  driver.laps.lapcount += 1;
  
  console.log(laptime);

  driver.laps.lapTimes.push(laptime);

  if (
    driver.laps.bestTime == null ||
    laptime < driver.laps.bestTime
  ) {
    driver.laps.bestTime = laptime;
  }

  race.markModified("drivers");
  await race.save();

  const io = getIo();
  if (io) {
    const races = await Race.find().lean();
    io.emit("race_update", races);
  }

  return true;
}

module.exports = { serverRestartCheck, addTimerToRace, resumeTimer, pauseTimer, getTimeFromDriver };