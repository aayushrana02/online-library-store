const wishList=require('../models/wishListModel')
const Book=require('../models/bookModel')

const addToWishList=async(req,res)=>{
    try {
        const {bookId}=req.params

        const book=await Book.findById(bookId);

        if(!book){
            return res.status(404).json({
                success:false,
                message:"Book not found"
            })
        }
        
        const alreadyInWishList=await wishList.findOne({bookId,
            readerId:req.user.userId
        })
        if(alreadyInWishList){
            return res.status(400).json({
                success:false,
                message:"Book already in wishlist"
            })
        }

        await wishList.create({
            readerId:req.user.userId,
            bookId,
        })

        return res.status(200).json({
            success:true,
            message:"Added to Wishlist"
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getMyWishList=async(req,res)=>{
    try {
        const wishlist=await wishList.find({
            readerId:req.user.userId
        }).populate("bookId").sort({createdAt: -1})

        if(!wishlist){
            return res.status(404).json({
                success:true,
                message:"wishlist is empty"
            })
        }


        return res.status(200).json({
            success:true,
            total:wishlist.length,
            wishlist
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const removeFromWishList=async(req,res)=>{
    try {
        const {id} =req.params

        const wishlist=await wishList.findById(id);

        if(!wishlist){
            return res.status(404).json({
                success:false,
                message:"wishlist item not found"
            })
        }

        if(req.user.userId !== wishlist.readerId.toString()){
            return res.status(403).json({
                success:false,
                message:"Unauthorized Access"
            })
        }

        await wishList.findByIdAndDelete(id);

        return res.status(200).json({
            success:true,
            message:"Removed From WishList"
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports={addToWishList , getMyWishList, removeFromWishList}