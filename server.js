require('dotenv').config();
const express = require("express");
const userRoutes = require("./routes/userRoute");
const postRoutes = require("./routes/postRoutes");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const authRoutes = require('./routes/authRoutes');
const limiter = require('./rateLimit')
// const bcrypt = require("bcryptjs");
// const User = require("./models/userModel");


const app = express();

// Middlewares
app.use(express.static(path.join(__dirname, "uploads")));
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));


app.use(limiter);

// Routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API is working on Vercel" });
});


// Database connection
const db = require("./config/db");

// Server start
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server listening on port ${process.env.PORT || 3000}`);
});

//-->first admin created once

// async function createFirstAdmin() {
//   const existingAdmin = await User.findOne({ role: "admin" });
//   if (existingAdmin) {
//     console.log("Admin already exists");
//     return;
//   }

//   const hashedPassword = await bcrypt.hash("admin123", 10); 
//   const admin = new User({
//     name: "Super Admin",
//     email: "admin@example.com",
//     password: hashedPassword,
//     role: "admin"
//   });

//   await admin.save();
//   console.log("First admin created successfully");
// }

// createFirstAdmin();


// Error handling
const errorHandler = require("./middelewares/errorHandler");
app.use(errorHandler);


// Export for Vercel
module.exports = (req, res) => {
  app(req, res);
};