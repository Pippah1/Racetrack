//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('./raceService');
const Race = require('../models/Race');
const mongoose = require('mongoose');

const addDriverToRace = async (raceId, driverName) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Race not found');

  if (race.state !== 'PENDING') throw new Error('Cannot add drivers after the race has started/finished');
  if (race.drivers.some(d => d.driverName.toLowerCase() === driverName.toLowerCase())) throw new Error('Driver name already exists');
  if (race.drivers.length >= 8) throw new Error('There are already 8 drivers in this race');

  let carNumber;
  do {
    carNumber = Math.floor(Math.random() * 100) + 1;
  } while (race.drivers.some(d => d.carNumber === carNumber));

  const newDriver = {
    _id: new mongoose.Types.ObjectId(),
    driverName,
    carNumber,
    laps: {}
  }

  race.drivers.push(newDriver);
  await race.save();

  const io = getIo();

  if (io) {
    const races = await Race.find().lean();
    io.emit("race_update", races);
  }

  return true;
}

const editDriverToRace = async (raceId, driverId, newDriverName, newCarNumber) => {
  const race = await Race.findById(raceId);

  if (!race) throw new Error('Race not found');
  if (race.state !== 'PENDING') throw new Error('Cannot edit drivers after the race has started/finished');

  const driver = race.drivers.find((d) => d._id.toString() === driverId);
  if (!driver) throw new Error('Driver not found');

  if (race.drivers.some((d) => d.driverName.toLowerCase() === newDriverName.toLowerCase())) throw new Error('Driver name already exists');
  if (race.drivers.some(driver => driver.carNumber === newCarNumber)) throw new Error('Driver car number has already been assigned');

  console.log(newDriverName);
  console.log(newCarNumber);

  if (newDriverName && newDriverName.trim() !== '') {
    driver.driverName = newDriverName.trim();
  }

  if (newCarNumber !== undefined && newCarNumber !== null) {
    driver.carNumber = newCarNumber;
  }

  race.markModified('drivers');
  await race.save();

  const io = getIo();

  if (io) {
    const races = await Race.find().lean();
    io.emit("race_update", races);
  }

  return true;
}

const deleteDriver = async (raceId, driverId) => {
  const race = await Race.findById(raceId);

  if (!race) throw new Error('Race not found');
  if (race.state !== 'PENDING') throw new Error('Cannot delete drivers after the race has started/finished');

  const initialLength = race.drivers.length;

  race.drivers = race.drivers.filter((d) => d._id.toString() !== driverId);

  if (race.drivers.length === initialLength) {
    throw new Error('Driver not found')
  }

  race.markModified('drivers');
  await race.save();

  const io = getIo();

  if (io) {
    const races = await Race.find().lean();
    io.emit("race_update", races);
  }
  return true;
}

module.exports = {addDriverToRace, editDriverToRace, deleteDriver}