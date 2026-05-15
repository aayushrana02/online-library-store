const mongoose=require('mongoose')

const ratingSchema=new mongoose.Schema({
    readerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Reader",
        required:true
    },
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref :"Book",
        required:true
    },
    rating:{
        type:Number,
        required:true,
        min:1,
        max:5
    },
    review:{
        type:String,
        default:""
    }
},
{
    timestamps:true,
})

module.exports=mongoose.model("Rating",ratingSchema)