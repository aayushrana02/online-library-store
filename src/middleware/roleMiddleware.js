const jwt = require('jsonwebtoken')

const isAuthor = async (req, res, next) => {

    try {
        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({
                success: false,
                message: "Token is Missing"
            })
        }

        const token = header.replace("Bearer ", "")

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        req.user = decoded;

        if(req.user.role !== "author"){
            return res.status(401).json({
                success:false,
                message:"Access Denied"
            })
        }
        next();
    } catch (error) {
        return res.status(401).json({
            success:false,
            message:"Invalid Token",
            // error_message:error.message
        })
    }
}

const isReader=async(req,res,next)=>{
try {
        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({
                success: false,
                message: "Token is Missing"
            })
        }

        const token = header.replace("Bearer ", "")

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        req.user = decoded;

        if(req.user.role !== "reader"){
            return res.status(401).json({
                success:false,
                message:"Login as reader to furthure access "
            })
        }
        next();
    } catch (error) {
        return res.status(401).json({
            success:false,
            message:"Invalid Token",
            // error_message:error.message
        })
    }
}

module.exports={isAuthor,isReader}