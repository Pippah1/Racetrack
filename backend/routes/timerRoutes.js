//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:3000/api/timer

const express = require('express');
const { startTimer, timerStop, timerResumed, getTime } = require('../controllers/timerController');
const router = express.Router();

router.patch('/start/:raceId', startTimer);

router.patch('/stop/:raceId', timerStop);

router.patch('/resume/:raceId', timerResumed);

router.patch('/laptime/:raceId/:driverId', getTime);

module.exports = router;