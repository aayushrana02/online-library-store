const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(400).json({
                success: false,
                message: "User Not Exist",
            });
        }

        const pass = await bcrypt.compare(password, existingUser.password);

        if (!pass) {
            return res.status(400).json({
                success: false,
                message: "Invalid Crediantials",
            });
        }

        const token = jwt.sign({
            id: existingUser._id,
            role: existingUser.role,
            userId: existingUser.userId,
        },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: "7d",
            }
        );

        return res.status(200).json({
            success:true,
            message:"Login Successful..",
            token,
            role: existingUser.role,
            userId: existingUser.userId,
        })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { loginUser };
