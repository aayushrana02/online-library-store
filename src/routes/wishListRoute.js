const express=require('express')
const router=express.Router()

const {isReader}=require('../middleware/roleMiddleware')
const authMiddleware=require('../middleware/authMiddleware')

const wishListController=require('../controllers/wishListController')

router.post('/addToWishList/:bookId',authMiddleware,isReader,wishListController.addToWishList);
router.get('/getMyWishList',authMiddleware,isReader,wishListController.getMyWishList)
router.delete('/remove/:id',authMiddleware,isReader,wishListController.removeFromWishList)


module.exports=router