const Joi = require("joi");

const movieSchema = Joi.object({
    name: Joi.string().required(),
    date: Joi.date().required(),
    director: Joi.string().required(),
    ticketPrice: Joi.number().required()
});

module.exports = movieSchema;