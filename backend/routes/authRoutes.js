//Authentication for employee pages
//http://localhost:5000/auth

const express = require('express');
const router = express.Router();
const { loginHandler } = require('../controllers/authController');

router.post('/login', loginHandler);

module.exports = router;