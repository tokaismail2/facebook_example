const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .required()
    .messages({
      "string.base": "Name must be a text",
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters long",
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Please enter a valid email address",
      "string.empty": "Email is required",
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.base": "Password must be a text",
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters long",
    }),

  role: Joi.string()
    .valid("user", "admin")
    .default("user")
    .messages({
      "any.only": "Role must be either 'user' or 'admin'",
    }),

  photo: Joi.string().optional(),
});

const updateUserPutSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .messages({
      "string.base": "Name must be a text",
      "string.min": "Name must be at least 3 characters long",
    }),

  email: Joi.string()
    .email()
    .messages({
      "string.email": "Please enter a valid email address",
    }),

  password: Joi.string()
    .min(6)
    .messages({
      "string.min": "Password must be at least 6 characters long",
    }),

  role: Joi.string()
    .valid("user", "admin")
    .messages({
      "any.only": "Role must be either 'user' or 'admin'",
    }),

  photo: Joi.string(),
});

module.exports = {
  createUserSchema,
  updateUserPutSchema,
};
