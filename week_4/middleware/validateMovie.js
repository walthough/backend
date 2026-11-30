
export default function validateMovie(schema) {
    return function (req, res, next) {
        const { error, value } = schema.validate(req.body ?? {}, {
            abortEarly: false
        });

        if (error) {
            const messages = error.details.map((detail) => detail.message);

            return res.status(400).json({
                error: {
                    code: "VALIDATION_ERROR",
                    message: "Movie data is invalid",
                    details: messages
                }
            });
        }

        req.body = value;
        next();
    };
}
