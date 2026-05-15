const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const User = require('../models/userModel')
const Author = require('../models/authorModel')
const calculateAge = require('../utils/caluculateAge')

const registerAuthor = async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            username,
            email,
            password,
            phone,
            gender,
            qualification,
            avatar,
            bio,
            role,
            birthDate

        } = req.body;
        //check user via email
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "Email Already Exists" })
        }

        //hash password
        const hashpass = await bcrypt.hash(password, 10)

        //check username is available or not
        const existingUserName = await Author.findOne({ username })
        if (existingUserName) {
            return res.status(400).json({ message: "Username is not available" })
        }

         //calculate age
         const getAge=calculateAge(birthDate)


        const addAuthor = await Author.create({
            firstname,
            lastname,
            username,
            phone,
            gender,
            qualification,
            avatar,
            bio,
            birthDate,
            age:getAge

        })

        const addAuthInUser = await User.create({
            email,
            password: hashpass,
            role,
            userId: addAuthor._id

        })


        const token = jwt.sign(
            {
                id: addAuthInUser._id,
                role: addAuthInUser.role

            },
            process.env.JSON_TOKEN,
            {
                expiresIn: "7d"
            }
        );



        return res.status(201).json({
            success: true,
            message: "Registration Successfully..",
            token,
            role: addAuthInUser.role
        })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}



module.exports = { registerAuthor }