import Joi from "joi";

export const createPropertySchema = Joi.object({
  title: Joi.string().max(150).required(),
  description: Joi.string().allow(""),
  property_type: Joi.string().valid("house","apartment","shop","office","land").required(),
  purpose: Joi.string().valid("rent","sale").required(),
  price: Joi.number().min(0).required(),
  currency: Joi.string().max(10).default("USD"),
  address_line: Joi.string().allow(""),
  city: Joi.string().allow(""),
  state: Joi.string().allow(""),
  country: Joi.string().allow(""),
  postal_code: Joi.string().allow(""),

  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional(),

  bedrooms: Joi.number().integer().min(0).optional(),
  bathrooms: Joi.number().integer().min(0).optional(),
  area_sqft: Joi.number().integer().min(0).optional(),
  furnished: Joi.boolean().optional(),
  available_from: Joi.date().optional(),
});
