import express from "express"
import cors from "cors"
import authorRouter from "./routes/authorRoute.js"
import userRouter from "./routes/userRoute.js"
import readerRouter from "./routes/readerRoute.js"
import bookRouter from "./routes/bookRoute.js"
import ratingRouter from "./routes/ratingRoute.js"
import wishListRouter from "./routes/wishListRoute.js"
import purchaseRouter from "./routes/purchaseRoute.js"

const app = express()

const port = 3000
app.use(cors())
app.use(express.json())



//Author Route
app.use("/api/author",authorRouter)

//User Route
app.use("/api/user",userRouter)

//Reader Route
app.use("/api/reader",readerRouter)

//Book Route
app.use("/api/book",bookRouter)

//Rating Route
app.use("/api/rating",ratingRouter)

//WishList Route
app.use("/api/wishList",wishListRouter)

//Purchase Route
app.use("/api/data",purchaseRouter)

export default app;