const mongoose = require('mongoose')

const authorSchema = mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true,
    },
    lastname: {
        type: String,
        required: true,
        trim: true,
    },
    username: {
        type: String,
        required: true,
        // unique:true,
        trim: true,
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
    phone: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"]
    },
    qualification: {
        type: String,
        enum: ["Graduate", "Post-Graduate", "Ph.D"],
        required:true
    },
    avatar: {
        type: String,
        default: "none.jpg"
    },
    bio: {
        type: String,
        default:""
    },
    verificationStatus: {
        type: String,
        enum: ["Active", "Pending", "Banned"],
        default: "Pending"
    },
    birthDate: {
        type: Date,
        required: false
    },
    age: {
        type: String,
        required: false
    }
},
    {
        timestamps: true
    }
)

module.exports=mongoose.model("Author",authorSchema);

