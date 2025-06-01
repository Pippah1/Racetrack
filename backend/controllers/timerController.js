const { addTimerToRace, getTimeFromDriver } = require('../services/timerService');

const startTimer = async (req, res) => {
  const { raceId } = req.params;

  try {
    await addTimerToRace(raceId);    
    return res.status(200).json({ success: true, message: 'Race timer has been started.' });

  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Failed to start timer.' });
  }
}

const getTime = async (req, res) => {
  const { raceId, driverId } = req.params;

  try {
    await getTimeFromDriver(raceId, driverId);  
    return res.status(200).json({ success: true, message: 'Driver laptime has been recorded.' });

  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Failed to get driver laptime.' });
  }
}

module.exports = { startTimer, getTime };