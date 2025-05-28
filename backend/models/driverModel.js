//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceModel');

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

const editDriverToRace = (raceId, driverId, newDriverName, newCarNumber) => {
  const races = fetchAllRaces();
  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (!race) return false;

  const driver = race.drivers.find((d) => d.id === parseInt(driverId, 10));
  driver.driverName = newDriverName;
  driver.carNumber = newCarNumber;

  const io = getIo();

  if (io) {
    io.emit("race_update", races);
  }

  return newDriverName;
}

const deleteDriver = (raceId, driverId) => {
  const races = fetchAllRaces();
  const io = getIo();
  const race = races.find((r) => r.id === parseInt(raceId, 10));
  const driverIdParsed = parseInt(driverId); 

  if (!race) return false;

  const driverIndex = race.drivers.findIndex(d => d.id === driverIdParsed);

  if (driverIndex !== -1) {
    race.drivers.splice(driverIndex, 1);
    if (io) {
      io.emit("race_update", races);
    }
    return true;
  }
  return false;
}

module.exports = {addDriverToRace, editDriverToRace, deleteDriver}