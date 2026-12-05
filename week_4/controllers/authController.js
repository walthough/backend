import bcrypt from "bcrypt";
import { findUserByEmail, createUser } from "../models/userModel.js";
import jwt from "jsonwebtoken";

export async function register(req, res, next) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({ error: "Email is required" });
    }

    if (typeof password !== "string" || password.length === 0) {
        return res.status(400).json({ error: "Password is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail.length > 255) {
        return res.status(400).json({ error: "Email is too long" });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({ error: "Password is too long" });
    }

    try {
        const existingUser = await findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({ error: "Email is already registered" });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await createUser(normalizedEmail, passwordHash);

        res.status(201).json(user);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ error: "Email is already registered" });
        }

        next(error);
    }
}

export async function login(req, res, next) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ error: "Email and password are required" });
    }

    try {
        const user = await findUserByEmail(email.trim().toLowerCase());

        if (!user || Buffer.byteLength(password, "utf8") > 72) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const passwordMatches = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatches) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({ token });
    } catch (error) {
        next(error);
    }
}