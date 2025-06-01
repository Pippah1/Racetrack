//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.)

const { addRace, fetchAllRaces, editStateToRace, editFlagToRace, deleteRace } = require('../services/raceService');

const createRace = async (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).json({ message: "Race name is required" });

  try {

    await addRace({
      name,
      state: 'PENDING',
      drivers: [],
      flag: "",
      timer: {},
    });

    return res.status(200).json({ success: true, message: `Race created successfully.` });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Failed to create race.' });
  }
};

const getRaces = async (req, res) => {
  try {
    const races = await fetchAllRaces();
    res.json(races);
  } catch (err) {
    console.error('Failed to fetch races:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const ongoingRace = async (req, res) => {
    const { raceId } = req.params;
    const newState = 'ONGOING';
    const dangerFlag = 'Danger'
    
    try {
        const updated = await editStateToRace(raceId, newState, dangerFlag);

        if (updated) {
            res.status(200).json({ success: true, message: 'Race has been set to ongoing.' });
        } else {
            res.status(404).json({ success: false, message: 'Failed to update race state.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
}

const startRace = async (req, res) => {
    const { raceId } = req.params;
    const newState = 'STARTED';
    const safeFlag = 'Safe';

    try {
        const updated = await editStateToRace(raceId, newState, safeFlag);

        if (updated) {
            res.status(200).json({ success: true, message: 'Race has been started.' });
        } else {
            res.status(404).json({ success: false, message: 'Failed to update race state.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
}

const completeRace = async (req, res) => {
    const { raceId } = req.params;
    const newState = "COMPLETED";

    try {
        const updated = await editStateToRace(raceId, newState);

        if (updated) {
            res.status(200).json({ success: true, message: 'Race session has been completed.' });
        } else {
            res.status(404).json({ success: false, message: 'Failed to update race state.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
}

const changeFlag = async (req, res) => {
    const { raceId } = req.params;
    const { raceStatus } = req.body;

    if (!raceStatus) {
        return res.status(404).json({ message: "Flag not found" });
    }

    try {
        const updatedFlag = await editFlagToRace(raceId, raceStatus);

        if (updatedFlag) {
            res.status(200).json({ success: true, message: `Race flag has been changed to ${raceStatus}.` });
        } else {
            res.status(404).json({ success: false, message: 'Failed to update race flag.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
}

const raceSessionDelete = async (req, res) => {
    const { id } = req.params;

    try {
        const deleted = await deleteRace(id);

        if (deleted) {
            res.status(200).json({ success: true, message: 'Race deleted successfully.' });
        } else {
            res.status(404).json({ success: false, message: 'Race not found.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
}

module.exports = { createRace, getRaces, ongoingRace, startRace, completeRace, changeFlag, raceSessionDelete };