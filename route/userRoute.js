const { authentication, restrictTo } = require('../controller/authController');
const { getAllUser } = require('../controller/userController');

const router = require('express').Router();

router.route('/').get(authentication, restrictTo('0'), getAllUser);

router.get('/test', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Test API is working'
    });
});

module.exports = router;



// userRoute.js

// User routes

// GET /users