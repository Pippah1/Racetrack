//Maps URL paths to the correct controller functions
//Sets up routes (e.g., POST /create, DELETE /:id)
//http://localhost:3000/api/drivers

const express = require('express');
const router = express.Router();
const { getDrivers, addDriver } = require('../controllers/driverController');
const { driverDelete } = require('../controllers/driverController');

router.post('/:raceId/add', addDriver);

//router.delete('/delete/:id', driverDelete);

//router.get('/', getDrivers);

module.exports = router;