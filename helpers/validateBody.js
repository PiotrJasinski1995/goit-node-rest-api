import HttpError from "./HttpError.js";

const validateBody = (schema) => {
  const func = (req, _res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      // Łączymy wszystkie komunikaty z Joi w jeden string
      const message = error.details.map((d) => d.message).join(", ");
      return next(HttpError(400, message));
    }
    next();
  };

  return func;
};

export default validateBody;
