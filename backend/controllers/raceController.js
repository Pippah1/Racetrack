const { addRace, getAllRaces: fetchAllRaces } = require('../models/raceModel');

let raceIdCounter = 4;

const createRace = (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ message: "Race name is required"});
    }


    const newRace = {
        id: raceIdCounter++,
        name,
        state: 'waiting',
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

module.exports = { createRace, getRaces };