const Joi = require("joi");

module.exports = Joi.object({
  name: Joi.string().required(),
  ticketBought: Joi.array().items(Joi.string()).required(),
  totalSale: Joi.number().required(),
  email: Joi.string().email().required(),
  dateVisited: Joi.array().items(Joi.string().isoDate()).required()
});