const { authentication, restrictTo } = require('../controller/authController');
const {
    createProject,
    getAllProject,
    getProjectById,
    updateProject,
    deleteProject,
} = require('../controller/projectController');

const router = require('express').Router();

router
    .route('/')
    .post(authentication, restrictTo('1'), createProject)
    .get(authentication, restrictTo('1'), getAllProject);

router
    .route('/:id')
    .get(authentication, restrictTo('1'), getProjectById)
    .patch(authentication, restrictTo('1'), updateProject)
    .delete(authentication, restrictTo('1'), deleteProject);

module.exports = router;






// projectRoute.js

// Project CRUD routes

// POST /projects

// GET /projects

// PATCH /projects/:id

// DELETE /projects/:id