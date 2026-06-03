const Joi = require("joi");

module.exports = (req, res, next) => {

    const schema = Joi.string()
        .min(1)
        .max(39)
        .required();

    const { error } =
        schema.validate(req.params.username);

    if (error) {

        return res.status(400).json({
            message: error.details[0].message
        });
    }

    next();
};