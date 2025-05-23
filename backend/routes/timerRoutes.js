//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:3000/api/timer

const express = require('express');
const { startTimer, getTime } = require('../controllers/timerController');
const router = express.Router();

router.patch('/start/:raceId', startTimer);

router.patch('/laptime/:raceId/:driverId', getTime);

module.exports = router;