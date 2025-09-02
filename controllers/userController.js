const ApiError = require("../utils/apiError");
const User = require("../models/userModel");
const ResponseTypes = require("../utils/responseTypes");
const responseWrapper = require("../utils/responseWrapper");
const bcrypt = require("bcryptjs");
const Post = require('../models/postModel')

// create user (admin)
const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role  } = req.body;
    const imageUrls = req.images || [];

    if (!name || !password || !email || !role) {
      return next(new ApiError("Missing required fields", ResponseTypes.BAD_REQUEST.code));
    }

    // check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new ApiError("Email already in use", ResponseTypes.BAD_REQUEST.code));
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      password: hashedPassword,
      email,
      role,
      ...(imageUrls.length === 1
        ? { image: imageUrls[0] }
        : { images: imageUrls }),
    });

    responseWrapper(res, ResponseTypes.CREATED, "User created successfully", newUser);
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// get all (admin)
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    responseWrapper(res, ResponseTypes.SUCCESS, "Users retrieved successfully", users);
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// get by id (admin)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return next(new ApiError("User not found", ResponseTypes.NOT_FOUND.code));
    }

    responseWrapper(res, ResponseTypes.SUCCESS, "User retrieved successfully", user);
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// update (PUT) (user)
const updateUserPutMethod = async (req, res, next) => {
  try {
    const { name, password, email } = req.body;
    const imageUrls = req.images || [];

    let updateData = {
      ...(name && { name }),
      ...(email && { email }),
      ...(imageUrls.length === 1
        ? { image: imageUrls[0] }
        : imageUrls.length > 1
        ? { images: imageUrls }
        : {}),
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return next(new ApiError("User not found", ResponseTypes.NOT_FOUND.code));
    }

    responseWrapper(res, ResponseTypes.SUCCESS, "User updated successfully", updatedUser);
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

// delete (admin) (user --> delete account)
const deleteUserById = async (req, res, next) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return next(new ApiError("User not found", ResponseTypes.NOT_FOUND.code));
    }

    await Post.deleteMany({ userId: deletedUser._id });

    responseWrapper(
      res,
      ResponseTypes.SUCCESS,
      "User and related posts deleted successfully",
      deletedUser
    );
  } catch (err) {
    next(new ApiError(err.message, ResponseTypes.SERVER_ERROR.code));
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUserPutMethod,
  deleteUserById,
};
