const catchAsync = (fn) => {
    const errorHandler = (req, res, next) => {
        fn(req, res, next).catch(next);
    };

    return errorHandler;
};

module.exports = catchAsync;





// catchAsync.js

// Avoids writing

// try{
// ...
// }
// catch(err){
// next(err)
// }

// everywhere.

// Instead

// catchAsync(async(req,res,next)=>{
// ...
// })

// automatically catches errors.