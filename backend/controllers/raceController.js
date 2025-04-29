//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.)

const { addRace, getAllRaces: fetchAllRaces, deleteRace } = require('../models/raceModel');

let raceIdCounter = 4;

const createRace = (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ message: "Race name is required"});
    }

    const newRace = {
        id: raceIdCounter++,
        name,
        state: 'PENDING',
        drivers: [],
        laps: []
    };

    addRace(newRace);

    res.status(201).json(newRace);
};

const getRaces = (req, res) => {
    const races = fetchAllRaces();
    res.json(races);
}

const raceSessionDelete = (req, res) => {
    const { id } = req.params;
    const deleted = deleteRace(id);

    if (deleted) {
        res.status(200).json({ success: true, message: 'Race deleted successfully.' });
    } else {
        res.status(404).json({ success: false, message: 'Race not found.' });
    }
}

module.exports = { createRace, getRaces, raceSessionDelete };