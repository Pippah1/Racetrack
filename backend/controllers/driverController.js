//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.)

const { getAllRaces: fetchAllRaces } = require('../models/raceModel');
const { addDriverToRace, editDriverToRace, deleteDriver } = require('../models/driverModel');


let driverIdCounter = 101;

const addDriver = (req, res) => {
  const { driverName, raceId } = req.body;
  const races = fetchAllRaces();

  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (race.drivers.length >= 8) {
    return res.status(400).json({
      success: false,
      message: 'There are already 8 drivers in this race'
    });
  }

  let randomCarNumber;
  do {
    randomCarNumber = Math.floor(Math.random() * 100) + 1;
  } while (race.drivers.some(driver => driver.carNumber === randomCarNumber));

  if (race.state !== 'PENDING') {
    return res.status(400).json({
      success: false,
      message: 'Cannot add drivers after the race has started/finished'
    });
  }

  if (race.drivers.some((d) => d.driverName === driverName)) {
    return res.status(400).json({ success: false, message: 'Driver name already exists' });
  }

  const newDriver = {
    id: driverIdCounter++,
    driverName: driverName,
    carNumber: randomCarNumber,
    laps: 0,
    fastestLap: null,
  };

  addDriverToRace(raceId, newDriver);

  console.log(`Added driver "${driverName}" to race ${raceId}`);
  return res.json({ success: true, driver: newDriver });
}

const editDriver = (req, res) => {
  const { newDriverName } = req.body;
  const { raceId, driverId } = req.params;
  const races = fetchAllRaces();

  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (race.state !== 'PENDING') {
    return res.status(400).json({
      success: false,
      message: 'Cannot edit drivers after the race has started/finished'
    });
  }

  if (race.drivers.some((d) => d.driverName === newDriverName)) {
    return res.status(400).json({ success: false, message: 'Driver name already exists' });
  }

  const driver = race.drivers.find((d) => d.id === parseInt(driverId, 10));

  driver.driverName = newDriverName;
  editDriverToRace(raceId, driverId, driver.driverName);

  res.status(200).json({
    success: true,
    message: "Driver updated successfully",
    updatedDriver: driver
  });
}

const driverDelete = (req, res) => {
  const { raceId, driverId } = req.params;
  const deleted = deleteDriver(raceId, driverId);

  if (deleted) {
    res.status(200).json({ success: true, message: 'Driver deleted successfully.' });
  } else {
    res.status(404).json({ success: false, message: 'Driver not found.' });
  }
}

module.exports = { addDriver, editDriver, driverDelete };