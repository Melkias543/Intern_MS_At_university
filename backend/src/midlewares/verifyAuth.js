import jwt from 'jsonwebtoken'
import StatusCodes from 'http-status-codes'
const verifyAuth = (req,res,next)=>{
// const authorization = req.headers.authorization



const token = req.headers.authorization?.split(" ")[1]
if(!token){
    return res.status(StatusCodes.UNAUTHORIZED).json({
        status:false,
        msg:"No token provided."
    })}


try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    // console.log(decoded)
    req.user = decoded
    next()
} catch (error) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
        status:false,
        msg:"Invalid token."
    })}
}



const verifyRole = (ROLE)=>{




return (req,res,next)=>{
    if(!ROLE.includes(req.user.role)){
        return res.status(StatusCodes.FORBIDDEN).json({
            status:false,
            msg:"Access denied. Insufficient permissions."
        })}
        next()
}



 }

export default  {verifyAuth,verifyRole}