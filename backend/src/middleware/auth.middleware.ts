import { NextFunction ,RequestHandler,Response,Request} from "express"
import { AuthRequest } from "../types/api"
import { verifyToken } from "../utils/jwt"

export const protectRoute:any = (req:AuthRequest,res:Response,next:NextFunction)=>{
    
    const token = req.headers.authorization?.split(' ')[1]
    if(!token){
        return res.status(401).json({success:false,message:'No,token authorisation denied'})
    }
    try{
        const decoded = verifyToken(token);
        req.user = {userId:decoded.userId}
        next();
    }catch(err){
        return res.status(401).json({success:false,message:'Inavalid token'});
    }
}