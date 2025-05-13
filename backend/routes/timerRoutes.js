//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:3000/api/timer

const express = require('express');
const { startTimer } = require('../controllers/timerController');
const router = express.Router();

router.post('/start/:raceId', startTimer);

module.exports = router;