const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const responseWrapper = require('../utils/responseWrapper');
const responseTypes = require('../utils/responseTypes');
const ApiError = require('../utils/apiError');
require("dotenv").config();


//register
const register = async (req, res, next) => {
    try {
        const { name, email, password ,role } = req.body;
        const photo = req.images || [];

        if (!name || !email || !password  || !role) {

            return next(new ApiError("All fields are required", responseTypes.BAD_REQUEST.code));
        }
        const findEmail = await User.findOne({ 'email.emailAddress': email });
        if (findEmail) {
            return next(new ApiError("Email is already in use", responseTypes.BAD_REQUEST.code));
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email: email,
            password: hashedPassword,
            role,
               ...(photo.length === 1
        ? { image: photo[0] }
        : { images: photo }),

          
        });
        const savedUser = await newUser.save();

         const generateTokens = (userId, role) => {
            const ACCESS_TOKEN = jwt.sign({ userId, role }, process.env.JWT_ACCESS_TOKEN_SECRET, { expiresIn: process.env.EXPIRE_ACCESS_TOKE});
            const REFRESH_TOKEN = jwt.sign({ userId, role }, process.env.JWT_REFRESH_TOKEN_SECRET, { expiresIn: process.env.EXPIRE_REFRESH_TOKE});
            return { ACCESS_TOKEN, REFRESH_TOKEN };
        };

        const { ACCESS_TOKEN, REFRESH_TOKEN } = generateTokens(savedUser._id, savedUser.role);

        responseWrapper(res,responseTypes.CREATED,"User registered successfully", {ACCESS_TOKEN, REFRESH_TOKEN});

    } catch (error) {
        console.log((error))
        const statusCode = error.code || responseTypes.SERVER_ERROR.code;
        const message = statusCode === 400 ? error.message : responseTypes.SERVER_ERROR.message;
        return next(new ApiError(message, statusCode));
    }
};



///login

const login = async (req, res, next) => {
    try {
        const {email, password} = req.body;

         const user = await User.findOne({ 'email': email });
         

        if (!user) {
            return next(new ApiError("Email is not registered", responseTypes.NOT_FOUND.code));
        } 

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return next(new ApiError("Invalid password", responseTypes.UNAUTHORIZED.code));
        }

        const ACCESS_TOKEN = jwt.sign(
            {userId: user._id , role: user.role},
            process.env.JWT_ACCESS_TOKEN_SECRET,
            {expiresIn:process.env.EXPIRE_ACCESS_TOKE}
        );

        const REFRESH_TOKEN = jwt.sign(
            {userId: user._id, role: user.role},
            process.env.JWT_REFRESH_TOKEN_SECRET,
            {expiresIn: process.env.EXPIRE_REFRESH_TOKE}
        );

       return responseWrapper(res, responseTypes.SUCCESS, "User logged in successfully", {ACCESS_TOKEN, REFRESH_TOKEN});

    } catch (error) {
        const statusCode = error.code || responseTypes.SERVER_ERROR.code;
        const message = statusCode === 400 ? error.message : responseTypes.SERVER_ERROR.message;
        return next(new ApiError(message, statusCode));
    }

};



module.exports = {
    register,
    login,



}