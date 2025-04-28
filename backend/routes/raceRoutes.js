const express = require('express');
const { createRace, getRaces } = require('../controllers/raceController');
const { raceSessionDelete } = require('../controllers/raceController');
const router = express.Router();

router.post('/create', createRace);

router.delete('/delete/:id', raceSessionDelete);

router.get('/', getRaces);

router.get('/', (req, res) => {
    res.json({ message: "Race routes are working!" });
});

module.exports = router;