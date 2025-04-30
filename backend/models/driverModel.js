//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

const getAllDrivers = () => {
    const races = fetchAllRaces();
}

const addDriverToRace = (raceId, newDriver) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) {
    return null;
  }

  race.drivers.push(newDriver);

  const io = getIo();

  if (io) {
    io.emit("race_update", races);
  }
  
  return newDriver;
}

module.exports = {addDriverToRace}