// validations/postValidation.js
const Joi = require("joi");

const createPostSchema = Joi.object({
  title: Joi.string()
    .min(5)
    .required()
    .messages({
      "string.base": "Title must be a text",
      "string.empty": "Title is required",
      "string.min": "Title must be at least 5 characters long",
      "any.required": "Title is required",
    }),

  content: Joi.string()
    .min(10)
    .required()
    .messages({
      "string.base": "Content must be a text",
      "string.empty": "Content is required",
      "string.min": "Content must be at least 10 characters long",
      "any.required": "Content is required",
    }),
      photo: Joi.string(),

});

const updatePostPutSchema = Joi.object({
  title: Joi.string()
    .min(5)
    .messages({
      "string.base": "Title must be a text",
      "string.empty": "Title is required",
      "string.min": "Title must be at least 5 characters long",
    }),

  content: Joi.string()
    .min(10)
    .messages({
      "string.base": "Content must be a text",
      "string.empty": "Content is required",
      "string.min": "Content must be at least 10 characters long",
    }),
    photo: Joi.string(),

});

module.exports = {
  createPostSchema,
  updatePostPutSchema,
};
