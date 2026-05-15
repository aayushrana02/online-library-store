const mongoose=require('mongoose')

const wishListSchema=new mongoose.Schema({
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Book",
        reruired:true
    },
    readerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Reader",
        required:true
    }
},{
    timestamps:true,
})

module.exports=mongoose.model("WishList",wishListSchema)