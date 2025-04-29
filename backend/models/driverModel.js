//Holds all data
//Manages core logic for creating, updating, deleting, and reading data

const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('../raceModel');

const getAllDrivers = () => {
    const races = fetchAllRaces();
}

const addDriverToRace = () => {

}