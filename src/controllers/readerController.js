const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const User = require('../models/userModel')
const Reader = require('../models/readerModel')
const calculateAge = require('../utils/caluculateAge')

const registerReader = async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            birthDate,
            avatar,
            bio,
            phone,
            gender,
            username,
            role,
            email,
            password,
        } = req.body

        //check for email
        const existingReader = await User.findOne({ email });
        if (existingReader) {
            return res.status(400).json({
                success: false,
                message: "Email Already Exists"
            })
        }

        //check for username
        const existingUsername = await Reader.findOne({ username })
        if (existingUsername) {
            return res.status(400).json({
                success: false,
                message: "Username not available"
            })
        }

        //password hash
        const hashpass = await bcrypt.hash(password, 10);

        //calculate age
        const getAge = calculateAge(birthDate)

        if (existingReader || existingUsername) {
            return res.status(400).json({
                success: false,
                message: "Username or Email already exists"
            })
        } else {

            const reader = await Reader.create({
                firstname,
                lastname,
                phone,
                birthDate,
                avatar,
                bio,
                gender,
                username,
                age: getAge
            })

            const authAdd = await User.create({
                email,
                password: hashpass,
                role,
                userId: reader._id
            })

            const token = jwt.sign({
                id: authAdd._id,
                role: authAdd.role
            },
                process.env.JWT_SECRET_KEY,
                {
                    expiresIn: "7d"
                }
            )

            return res.status(201).json({
                success: true,
                message: "Register Successfully..",
                token,
                id: authAdd._id
            })
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { registerReader }