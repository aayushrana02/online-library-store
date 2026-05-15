const Purchase=require('../models/purchaseModel')

const Book=require('../models/bookModel')

const purchaseBook=async(req,res)=>{
    try {
        
        const { bookId }=req.params;

        const book=await Book.findById(bookId);
        // console.log(book);
        
        if(!book){
            return res.status(404).json({
                success:false,
                message:"Book not found"
            })
        }

        const alreadyPurchased=await Purchase.findOne({
            bookId,
            readerId:req.user.userId,
        });

        if(alreadyPurchased){
            return res.status(404).json({
                success:false,
                message:"Book already Purchased"
            })
        }

        await Purchase.create({
            readerId:req.user.userId,
            bookId,
            amount:book.price
        })

        await  Book.findByIdAndUpdate(bookId,
            {
                $inc:{totalSales:book.price,totalSalesByQuantity:1}
            
        })

        return res.status(200).json({
            success:true,
            message:"Book Purchase Successfully.. "
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getMyLibrary=async(req,res)=>{
    try {
        
        const library=await Purchase.find({
            readerId:req.user.userId,
        }).populate("bookId").sort({createdAt:-1});

        if(!library){
            return res.status(404).json({
                success:false,
                message:"No Purchased Book"
            })
        }

        return res.status(200).json({
            success:true,
            message:"Book Found",
            total:library.length,
            library,
        })


    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports={ purchaseBook ,getMyLibrary }