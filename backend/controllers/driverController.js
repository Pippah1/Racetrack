//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.)

const { getAllRaces: fetchAllRaces } = require('../models/raceModel');
const { addDriverToRace } = require('../models/driverModel');


let driverIdCounter = 5;

const addDriver = (req, res) => {
  const { driverName, raceId } = req.body;
  const races = fetchAllRaces();

  const race = races.find((r) => r.id === parseInt(raceId, 10));

  if (race.state !== 'PENDING') {
    return res.status(400).json({
      success: false,
      message: 'Cannot add drivers after the race has started/finished',
    });
  }

  if (race.drivers.some((d) => d.driverName === driverName)) {
    return res.status(400).json({ success: false, message: 'Driver name already exists' });
  }

  const newDriver = {
    id: driverIdCounter++,
    driverName: driverName,
    carNumber: null,
    laps: 0,
    fastestLap: null,
  };

  addDriverToRace(raceId, newDriver);

  console.log(`Added driver "${driverName}" to race ${raceId}`);
  return res.json({ success: true, driver: newDriver });
}

module.exports = { addDriver };