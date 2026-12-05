import jwt from "jsonwebtoken";

export default function authenticate(req, res, next) {
    const authorization = req.get("Authorization");

    if (!authorization) {
        return res.status(401).json({ error: "Bearer token is required" });
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ error: "Bearer token is required" });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }

    next();
}