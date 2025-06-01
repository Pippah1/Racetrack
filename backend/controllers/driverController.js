//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.)

const { getAllRaces: fetchAllRaces } = require('../services/raceService');
const { addDriverToRace, editDriverToRace, deleteDriver } = require('../services/driverService');

const addDriver = async (req, res) => {
  const { driverName, raceId } = req.body;

  if (!driverName) {
    return res.status(400).json({ message: "Driver name is required" });
  }

  try {
    await addDriverToRace(raceId, driverName);

    return res.status(200).json({ success: true, message: `Driver "${driverName}" added to race successfully.` });
  } catch (error) {

    return res.status(400).json({ success: false, message: error.message || 'Failed to add driver.' });
  }
};

const editDriver = async (req, res) => {
  const { newDriverName, newCarNumber } = req.body;
  const { raceId, driverId } = req.params;

  try {
    await editDriverToRace(raceId, driverId, newDriverName, newCarNumber);

    return res.status(200).json({ success: true, message: 'Driver has been edited successfully.' });

  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Failed to edit driver.' });
  }
}

const driverDelete = async (req, res) => {
  const { raceId, driverId } = req.params;

  try {
    const deleted = await deleteDriver(raceId, driverId);

    if (deleted) {
      res.status(200).json({ success: true, message: 'Driver deleted successfully.' });

    } else {
      res.status(404).json({ success: false, message: 'Driver not found.' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
}

module.exports = { addDriver, editDriver, driverDelete };