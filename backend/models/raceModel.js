//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');

let races = [
  {
    id: 1,
    name: "Beachside Sprint",
    state: "PENDING",
    drivers: [
      {
        id: 200,
        driverName: "Madis",
        carNumber: 34,
        totalLaps: 0
      },
      {
        id: 300,
        driverName: "Muido",
        carNumber: 21,
        totalLaps: 0
      },
      {
        id: 210,
        driverName: "Armando",
        carNumber: 69,
        totalLaps: 0
      }
    ],
    flag: "",
    timer: [],
    laps: []
  },
  {
    id: 2,
    name: "Desert Rally",
    state: "PENDING",
    drivers: [],
    flag: "",
    laps: []
  },
  {
    id: 3,
    name: "Night Thunder",
    state: "COMPLETED",
    drivers: [],
    flag: "",
    laps: []
  }
];

const getAllRaces = () => races;

const addRace = (newRace) => {
  races.push(newRace);

  const io = getIo();

  if (io) {
    io.emit("race_update", races);
  }
  return newRace;
}

const editStateToRace = (raceId, newState, safeFlag) => {
  const races = getAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) return false;

  race.state = newState;

  if (safeFlag) {
    race.flag = safeFlag;
  }

  const io = getIo();
  
  if (io) {
    io.emit("race_update", races);

    if (newState === "STARTED") {
      io.emit("race:start", raceId );
      io.emit("race:flag", race.flag );
    }
  }

  return newState;
}

const editFlagToRace = (raceId, raceStatus) => {
  const races = getAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) return false;

  const validFlags = ["Safe", "Hazard", "Danger", "Finish"];

  if (!validFlags.includes(raceStatus)) return false;

  if (race.flag === raceStatus) {
    return true;
  }

  race.flag = raceStatus;

  const io = getIo();
  if (io) {
    io.emit("race:flag", race.flag);
    if (race.flag === "Finish") {
      race.state = "ENDRACE";
      io.emit("race_update", races)
    }
  }

  return true;
}

const deleteRace = (id) => {
  const io = getIo();
  const raceId = parseInt(id);

  const index = races.findIndex(race => race.id === raceId);
  if (index !== -1) {
    races.splice(index, 1);
    if (io) {
      io.emit("race_update", races);
      return true;
    }
  }
  return false;
}

module.exports = { getAllRaces, addRace, editStateToRace, editFlagToRace, deleteRace };