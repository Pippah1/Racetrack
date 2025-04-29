const express = require('express');
const router = express.Router();


router.get('/', getDrivers);

router.post('/', createDriver);

module.exports = router;