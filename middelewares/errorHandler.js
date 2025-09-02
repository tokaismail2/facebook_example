const ApiError = require("../utils/apiError");

function errorHandler(err, req, res, next) {
  console.error(err);

  
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "fail",
      message: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      status: "fail",
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      status: "fail",
      message: `Duplicate value for: ${Object.keys(err.keyValue)}`,
    });
  }

  res.status(500).json({ 
    status: "error", 
    message: "Something went wrong" 
  });
}

module.exports = errorHandler;
