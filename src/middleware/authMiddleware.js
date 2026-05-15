const jwt=require('jsonwebtoken')

const authMiddleware=async(req,res,next)=>{
    try {
        const header=req.headers.authorization;

        if(!header){
            return res.status(401).json({
                success:false,
                message:"Token is Missing"
            })
        }

        const token=header?.replace("Bearer ","");

        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET_KEY,
        );

        req.user=decoded

        next();


    } catch (error) {
        return res.status(401).json({
            success:false,
            message:"Invalid Token",
            error_message:error.message
        })
    }
}

module.exports=authMiddleware;