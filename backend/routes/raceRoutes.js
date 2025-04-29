//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)

const express = require('express');
const { createRace, getRaces } = require('../controllers/raceController');
const { raceSessionDelete } = require('../controllers/raceController');
const router = express.Router();

router.post('/create', createRace);

router.delete('/delete/:id', raceSessionDelete);

router.get('/', getRaces);

module.exports = router;