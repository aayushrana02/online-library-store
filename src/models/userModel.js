const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["author", "reader", "admin"],
        required: true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    }
    
}, {
    timestamps: true
})

module.exports=mongoose.model("User",userSchema)