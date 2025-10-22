import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).required(),
  identification: Joi.string().trim().min(3).required().disallow(""),
  email: Joi.string().trim().email().required().disallow(""),
  password: Joi.string().min(6).required().disallow(""),
  roles: Joi.array().items(Joi.string().trim().disallow("")).min(1),
});

export const loginSchema = Joi.object({
  login: Joi.string().trim().required().disallow(""),
  password: Joi.string().required().disallow(""),
});