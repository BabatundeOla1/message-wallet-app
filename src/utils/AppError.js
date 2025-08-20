class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;

    // Keeps stack trace clean for AppError (not system errors)
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
