const { getIo } = require('../socketio/socketManager');
const { getAllRaces: fetchAllRaces } = require('../raceModel');

const races = fetchAllRaces;
