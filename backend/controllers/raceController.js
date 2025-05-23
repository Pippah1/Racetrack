//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.) 

const { addRace, getAllRaces: fetchAllRaces, editStateToRace, editFlagToRace, deleteRace } = require('../models/raceModel');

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
        flag: "",
        timer: [],
        lapcount: 0,
    };

    addRace(newRace);

    res.status(201).json(newRace);
};

const getRaces = (req, res) => {
    const races = fetchAllRaces();
    res.json(races);
}

const ongoingRace = (req, res) => {
    const { raceId } = req.params;
    const races = fetchAllRaces();
    const race = races.find((r) => r.id === parseInt(raceId, 10));

    if (!race) {
        return res.status(404).json({ message: "Race not found" });
    }

    const newState = "ONGOING";
    const dangerFlag = "Danger"

    race.state = newState;
    race.flag = dangerFlag;

    const updated = editStateToRace(raceId, race.state, race.flag);

    if (updated) {
        return res.status(200).json({ success: true, message: 'Race has been set to ongoing.'})
    } else {
        return res.status(500).json({ success: false, message: "Failed to update race state." });
    }
}

const startRace = (req, res) => {
    const { raceId } = req.params;
    const races = fetchAllRaces();
    const race = races.find((r) => r.id === parseInt(raceId, 10));

    if (!race) {
        return res.status(404).json({ message: "Race not found" });
    }

    if (race.state === "STARTED") {
        return res.status(400).json({ success: false, message: "Race has already started." });
    }

    const newState = "STARTED";
    const safeFlag = "Safe";

    race.state = newState;
    race.flag = safeFlag

    const updated = editStateToRace(raceId, race.state, race.flag);

    if (updated) {
        return res.status(200).json({ success: true, message: 'Race has been started.'})
    } else {
        return res.status(500).json({ success: false, message: "Failed to update race state." });
    }
}

const completeRace = (req, res) => {
    const { raceId } = req.params;
    const races = fetchAllRaces();
    const race = races.find((r) => r.id === parseInt(raceId, 10));

    if (!race) {
        return res.status(404).json({ message: "Race not found" });
    }

    const newState = "COMPLETED";
    race.state = newState;

    const updated = editStateToRace(raceId, race.state);

    if (updated) {
        return res.status(200).json({ success: true, message: 'Race session has been completed.'})
    } else {
        return res.status(500).json({ success: false, message: "Failed to update race state." });
    }
}

const changeFlag = (req, res) => {
    const { raceId } = req.params;
    const races = fetchAllRaces();
    const race = races.find((r) => r.id === parseInt(raceId, 10));

    if (!race) {
        return res.status(404).json({ message: "Race not found" });
    }

    const { raceStatus } = req.body;

    if (!raceStatus) {
        return res.status(404).json({ message: "Flag not found" });
    }

    race.flag = raceStatus;

    const updatedFlag = editFlagToRace(raceId, race.flag);

    if (updatedFlag) {
        return res.status(200).json({ success: true, message: `Race flag has been changed to ${raceStatus}.`})
    } else {
        return res.status(500).json({ success: false, message: "Failed to update race flag." });
    }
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

module.exports = { createRace, getRaces, ongoingRace, startRace, completeRace, changeFlag, raceSessionDelete };