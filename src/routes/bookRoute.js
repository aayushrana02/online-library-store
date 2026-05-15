const express=require('express')
const router=express.Router();

const authMiddleware=require('../middleware/authMiddleware')
const roleMiddleware=require('../middleware/roleMiddleware')
const BookController=require('../controllers/bookController')
const adminMiddleware=require('../middleware/adminMiddleware')

router.post("/uploadBook",authMiddleware,roleMiddleware.isAuthor,BookController.uploadBook)
router.get('/allBooks',BookController.getAllBooks)
router.get('/getbook/:id',BookController.getSingleBook)
router.put('/updateBook/:id',authMiddleware,roleMiddleware.isAuthor,BookController.updateBook)
router.delete('/deleteBook/:id',authMiddleware,roleMiddleware.isAuthor,BookController.deleteBook)

router.get('/pendingBook',authMiddleware,adminMiddleware,BookController.getAllPendingBooks);
router.patch('/approveBook/:id',authMiddleware,adminMiddleware,BookController.approveBook)
router.patch('/rejectBook/:id',authMiddleware,adminMiddleware,BookController.rejectBook)

module.exports=router