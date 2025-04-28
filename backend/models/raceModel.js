const { getIo } = require('../socketio/socketManager');

let races = [
  {
    id: 1,
    name: "Beachside Sprint",
    state: "waiting",
    drivers: [],
    laps: []
  },
  {
    id: 2,
    name: "Desert Rally",
    state: "in-progress",
    drivers: [],
    laps: []
  },
  {
    id: 3,
    name: "Night Thunder",
    state: "finished",
    drivers: [],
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

module.exports = { getAllRaces, addRace, deleteRace };