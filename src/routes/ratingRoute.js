const express=require('express')
const router=express.Router();

const {isAuthor,isReader}=require('../middleware/roleMiddleware')
const authMiddleware=require('../middleware/authMiddleware')

const RatingController=require('../controllers/ratingController')

router.post("/addRating", authMiddleware, isReader, RatingController.addRating)
router.get('/getRating/:bookId',RatingController.getBookReview)
router.delete('/deleteRating/:id',authMiddleware,isReader,RatingController.deleteOwnReview)

module.exports=router;