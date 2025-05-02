//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:3000/api/drivers

const express = require('express');
const router = express.Router();
const { addDriver, editDriver, driverDelete } = require('../controllers/driverController');

router.post('/:raceId/add', addDriver);
router.patch('/:raceId/edit/:driverId', editDriver);
router.delete('/:raceId/delete/:driverId', driverDelete);

module.exports = router;