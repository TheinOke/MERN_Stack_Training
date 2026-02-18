const globalErrorHandler = (err,req, res, next) => {
    err.statusCode = err.statusCode || 500;
    
    console.log('Error:', err.message);
}

module.exports = globalErrorHandler