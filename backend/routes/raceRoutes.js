//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:5000/api/races

const express = require('express');
const { createRace, getRaces, ongoingRace, startRace, completeRace, changeFlag } = require('../controllers/raceController');
const { raceSessionDelete } = require('../controllers/raceController');
const router = express.Router();

router.post('/create', createRace);

router.delete('/delete/:id', raceSessionDelete);

router.patch('/ongoing/:raceId', ongoingRace);

router.patch('/start/:raceId', startRace);

router.patch('/complete/:raceId', completeRace);

router.patch('/flag/:raceId', changeFlag);

router.get('/', getRaces);

module.exports = router;