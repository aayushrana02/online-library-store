const express=require('express')
const router=express.Router()

const ReaderController=require('../controllers/readerController')

router.post("/registerReader",ReaderController.registerReader)

module.exports=router