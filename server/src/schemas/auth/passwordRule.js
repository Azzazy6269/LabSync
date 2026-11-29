// passwordRule.js
const Joi = require('joi');

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;

const passwordRule = Joi.string()
    .min(8)
    .max(100)
    .pattern(passwordRegex)
    .messages({
        'string.min': 'Password must be at least 8 characters long',
        'string.max': 'Password must not exceed 100 characters',
        'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one symbol'
    });

module.exports = passwordRule;