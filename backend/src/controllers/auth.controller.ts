import { Request,Response } from "express";
import { User } from "../models/user.model";
import bcrypt from 'bcrypt';
import { generateToken } from "../utils/jwt";
import { Types } from "mongoose";
import { ApiResponse } from "../types/api";

interface SignupRequestBody {
  name: string;
  email: string;
  password: string;
}
interface AuthResponse{
    user:{
        id:string;
        name:string;
        email:string;
    };
    token:string;
}
export const signup = async (req: Request<{}, {}, SignupRequestBody>, res: Response) => {
  try {
    const data : SignupRequestBody = req.body;
    let user = await User.findOne({ email:data.email })
    if(user) return res.status(400).json({success:false,message:"Email already exists"});
    const hashedPassword = await bcrypt.hash(data.password,10);
    user = await User.create({...data,password:hashedPassword})
    const token = generateToken(user._id.toString());
    const response:ApiResponse<AuthResponse> = {success:true,message :'User Registered Successfully',data:{user:{id:(user._id).toString(),name:user.name,email:user.email},token}};
    return res.status(200).json(response);
  } catch(error) {
    if(error instanceof Error)
      res.status(500).json({success:false,message:error.message})
    res.status(500).json({success:false,message:"Unknown Error"})
  }
};

interface LoginRequestBody {
  email: string;
  password: string;
}
export const login = async (req: Request<{}, {}, LoginRequestBody>,res:Response)=>{
    try{
        const data:LoginRequestBody = req.body;
        let user = await User.findOne({email: data.email});
        if(!user){
            return res.status(401).json({success:false,message:'User not found'});
        }
        else if(!await bcrypt.compare(data.password,user.password)){
            return res.status(401).json({success:false,message:'Invalid Password'});
        }
        const token = generateToken(user._id.toString());
        const result = {user:{id:user._id,name:user.name,email:user.email},token};
        return res.status(200).json({success : true,message:"User LoggedIn successfully",result});
    }catch(error){
      if(error instanceof Error)
        return res.status(500).json({success:false,message:error.message})
      return res.status(500).json({success:false,message:"Unknown Error"})
    }
}