/**
 * Custom Error Class for Operational Errors
 */
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);

        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true; // Flag to distinguish operational vs programming errors

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;
