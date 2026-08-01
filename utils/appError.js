class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith(4) ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;



// 5. utils/

// Contains reusable helper functions.

// appError.js

// Creates custom errors.

// Example

// throw new AppError("Invalid token",401)

// instead of

// throw new Error()