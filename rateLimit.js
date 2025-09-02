const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 5 * 60 * 1000, 
  max: 10, 
  message: "please try again later"
});
module.exports = limiter;
