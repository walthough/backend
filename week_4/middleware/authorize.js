export default function authorize(requiredRole) {
    return function (req, res, next) {
        if (req.user.role !== requiredRole) {
            return res.status(403).json({ error: "Access forbidden" });
        }

        next();
    };
}

