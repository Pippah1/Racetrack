//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');
const Race = require('../models/Race');

const fetchAllRaces = async () => {
  return await Race.find().lean();
};

const addRace = async (newRaceData) => {
  try {
    const newRace = new Race(newRaceData);
    await newRace.save();

    const io = getIo();
    if (io) {
      const races = await Race.find().lean();
      io.emit("race_update", races);
    }

    return newRace;
  } catch (err) {
    console.error("Failed to add race:", err);
    throw err;
  }
};

const editStateToRace = async (raceId, newState, Flag) => {

  try {
    const race = await Race.findById(raceId);
    if (!race) throw new Error('Race not found');

    race.state = newState;

    if (Flag) {
    race.flag = Flag;
    }

    await race.save();

    const io = getIo();
    if (io) {
      const races = await Race.find().lean();
      io.emit("race_update", races);

      if (newState === "ONGOING") { 
        io.emit("race:flag", race.flag );
      }

      if (newState === "STARTED") {
        io.emit("race:start", raceId );
        io.emit("race:flag", race.flag );
      }

      return true;
    } 
  } catch (error) {
    console.error("Failed to add race:", error);
    throw error;
  }
  return false;
};

const editFlagToRace = async(raceId, raceStatus) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Race not found');

  const validFlags = ["Safe", "Hazard", "Danger", "Finish"];
  if (!validFlags.includes(raceStatus)) return false;
  if (race.flag === raceStatus) return false;

  const previousFlag = race.flag;
  race.flag = raceStatus;

  if (race.flag === "Finish") {
    race.state = "ENDRACE";
    if (race.timer) {
      race.timer.state = "FINISHED";
    }
  }

  await race.save();

  const { resumeTimer, pauseTimer } = require('../services/timerService');
  const io = getIo();

  if (io) {
    const races = await Race.find().lean();

    io.emit("race_update", races);
    io.emit("race:flag", race.flag);

    if (race.flag === "Hazard") {
      pauseTimer(raceId);
    } else if (previousFlag === "Hazard" && race.flag !== "Finish") {
      resumeTimer(raceId);
    }

    if (race.flag === "Finish") {
      pauseTimer(raceId);
      io.emit("timer:finish", raceId);
    }
  }

  return true;
}

const deleteRace = async (id) => {
  const io = getIo();
  const deleted = await Race.findByIdAndDelete(id);
  if (deleted) {
    if (io) {
      const races = await Race.find().lean();
      io.emit("race_update", races);
    }
    return true;
  }

  return false;
}

module.exports = { fetchAllRaces, addRace, editStateToRace, editFlagToRace, deleteRace };