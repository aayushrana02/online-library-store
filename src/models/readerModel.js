const mongoose = require('mongoose')

const readerSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    birthDate: {
        type: Date,
        required: false
    },
    age:{
        type:String,
        required:false
    },
    avatar: {
        type: String,
        default: "none.jpg"
    },
    bio: {
        type: String,
        default:""
    },
    phone: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"]
    },
    username: {
        type: String,
        required: true,
        // unique: true,
        trim:true
    },
    // email: {
    //     type: String,
    //     required: true,
    //     unique: true,
    //     lowercase: true,
    //     trim: true
    // },
    // password: {
    //     type: String,
    //     required: true
    // },
    // enrolledCourses: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Course"
    // }],
},
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Reader", readerSchema)