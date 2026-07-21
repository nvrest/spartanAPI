import Joi from "joi";

const loginSchema = Joi.object({
    username: Joi.string().alphanum().min(4).max(100).required(),
    password: Joi.string().alphanum().min(8).max(60).required()
})
const registerSchema = Joi.object({
    username: Joi.string().alphanum().min(4).max(100).required(),
    password: Joi.string().alphanum().min(8).max(60).required(),
    email: Joi.string().email().optional()
})
const deleteSchema = Joi.object({
    id: Joi.alternatives().try(
        Joi.number(),
        Joi.string()
    ).required()
})

export default {
    loginSchema,
    registerSchema,
    deleteSchema
}