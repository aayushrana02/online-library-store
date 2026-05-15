import http from "http"
import dotenv from "dotenv"
import app from "./app.js";
import connectDb from "./config/db.js"

dotenv.config();

connectDb();

const server=http.createServer(app)

const PORT =process.env.PORT 

server.listen(PORT,()=>{
    console.log(`Server is Running on ${PORT}`);
    
})