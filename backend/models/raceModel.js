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
    ]
  },
  {
    id: 2,
    name: "Desert Rally",
    state: "PENDING",
    drivers: [],
    laps: []
  },
  {
    id: 3,
    name: "Night Thunder",
    state: "FINISHED",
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