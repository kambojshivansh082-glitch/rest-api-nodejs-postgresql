const user = require('../db/models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

const signup = catchAsync(async (req, res, next) => {
    const body = req.body;

    if (!['1', '2'].includes(body.userType)) {
        throw new AppError('Invalid user Type', 400);
    }

    const newUser = await user.create({
        userType: body.userType,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        password: body.password,
        confirmPassword: body.confirmPassword,
    });

    if (!newUser) {
        return next(new AppError('Failed to create the user', 400));
    }

    const result = newUser.toJSON();

    delete result.password;
    delete result.deletedAt;

    result.token = generateToken({
        id: result.id,
    });

    return res.status(201).json({
        status: 'success',
        data: result,
    });
});

const login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Please provide email and password', 400));
    }

    const result = await user.findOne({
        where: { email },
    });

    if (!result || !(await bcrypt.compare(password, result.password))) {
        return next(new AppError('Incorrect email or password', 401));
    }

    const token = generateToken({
        id: result.id,
    });

    return res.status(200).json({
        status: 'success',
        token,
    });
});

const authentication = catchAsync(async (req, res, next) => {
    let idToken = '';

    // ===== DEBUG LOGS =====
    console.log('==========================');
    console.log('Authorization Header:', req.headers.authorization);
    console.log('JWT Secret:', process.env.JWT_SECRET_KEY);
    console.log('==========================');

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer ')
    ) {
        idToken = req.headers.authorization.split(' ')[1];
    }

    console.log('Extracted Token:', idToken);

    if (!idToken) {
        return next(new AppError('Please login to get access', 401));
    }

    const tokenDetail = jwt.verify(idToken, process.env.JWT_SECRET_KEY);

    console.log('Decoded Token:', tokenDetail);

    const freshUser = await user.findByPk(tokenDetail.id);

    if (!freshUser) {
        return next(new AppError('User no longer exists', 400));
    }

    req.user = freshUser;

    next();
});

const restrictTo = (...userType) => {
    return (req, res, next) => {
        if (!userType.includes(req.user.userType)) {
            return next(
                new AppError(
                    "You don't have permission to perform this action",
                    403
                )
            );
        }

        next();
    };
};

module.exports = {
    signup,
    login,
    authentication,
    restrictTo,
};



// controller/

// Controllers contain the business logic.

// Routes only receive requests.

// Controllers decide what to do.

// authController.js

// Handles authentication.
// Functions inside:

// signup()
// login()
// authentication()
// restrictTo()