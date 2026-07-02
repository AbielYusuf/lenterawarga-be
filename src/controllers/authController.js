import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function register(req,res) {
    try {
        const { name, username, email, password } = req.body;

        if (!name || !username || !email || !password) {
            return res.status(400).json({
                message : "Semua field harus diisi"
            });
        }

        const [userExist] = await db.promise().query(
            "SELECT * FROM users WHERE email = ? OR username = ?",
             [email, username]
        );

        if (userExist.length > 0) {
            return res.status(400).json({
                message : "Email atau username sudah digunakan"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.promise().query(
            `insert into users (name, username, email, password) values (?, ?, ?, ?)`,
            [name, username, email, hashedPassword]
        );

        res.status(201).json({
            message : "Register berhasil"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function login(req,res) {
    try {
        const { email, password } = req.body;

        const [users] = await db.promise().query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(400).json({
                message : "User tidak ditemukan"
            });
        }

        const user = users[0];

        const isMatch =await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message : "Password salah"
            });
        }

        const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
     );

     res.status(200).json({
        message : "Login berhasil",
        token,
        user : {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
     });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

