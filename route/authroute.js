const { signup, login } = require('../controller/authController');

const router = require('express').Router();

router.route('/signup').post(signup);

router.route('/login').post(login);

module.exports = router;


// 4. route/

// Defines URLs.

// Routes receive request.

// Controllers do work.

// authRoute.js

// Authentication routes

// POST /signup

// POST /login