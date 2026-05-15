const mongoose=require('mongoose')

const purchaseSchema=new mongoose.Schema({
    readerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Reader",
        required:true,
    },
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Book",
        required:true,
    },
    amount:{
        type:Number,
        required:true
    },
    paymentStatus:{
        type:String,
        enum:["Pending","Completed","Failed"],
        default:"Completed"
    },
    purchaseDate:{
        type:Date,
        default:Date.now,
    },

},{
    timestamps:true
})

module.exports=mongoose.model("Purchase",purchaseSchema);