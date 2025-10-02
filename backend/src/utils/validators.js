import Joi from "joi";

// Common user validation schema
export const userSchema = Joi.object({
  name: Joi.string().min(20).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).required(),
  password: Joi.string()
    .min(8)
    .max(16)
    .pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/)
    .required()
    .messages({
      "string.pattern.base":
        "Password must have at least 1 uppercase and 1 special character",
    }),
});

// For rating validation
export const ratingSchema = Joi.object({
  storeId: Joi.number().integer().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
});
