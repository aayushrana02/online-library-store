const express=require('express')
const router=express.Router()

const authMiddleware=require('../middleware/authMiddleware')
const {isReader}=require('../middleware/roleMiddleware')

const PurchaseController=require('../controllers/purchaseController')

router.post('/purchase/:bookId',authMiddleware,isReader, PurchaseController.purchaseBook);
router.get('/myLibrary',authMiddleware,isReader,PurchaseController.getMyLibrary)


module.exports=router