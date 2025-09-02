const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const ResponseTypes = require('../utils/responseTypes');

const authenticateUser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError('Authentication token missing', ResponseTypes.UNAUTHORIZED.code));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch (error) {
    return next(new ApiError('Invalid or expired token', ResponseTypes.UNAUTHORIZED.code));
  }
};


const authenticateAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError('Authentication token missing', ResponseTypes.UNAUTHORIZED.code));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    req.admin = {
      adminId: decoded.adminId,
      role: decoded.role
    };

    next();
  } catch (error) {
    return next(new ApiError('Invalid or expired token', ResponseTypes.UNAUTHORIZED.code));
  }
};



module.exports = { authenticateUser, authenticateAdmin};
