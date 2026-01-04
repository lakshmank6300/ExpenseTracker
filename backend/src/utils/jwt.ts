import jwt, { Jwt } from 'jsonwebtoken';
import { ENV } from '../config/env';

interface JwtPayload {
  userId: string;
  iat: number;   
  exp: number;
}

export const generateToken  = (userId:string) : string=>{
    return jwt.sign({userId},ENV.SECRET_KEY)
}

export const verifyToken = (token:string) : JwtPayload=>{
    return jwt.verify(token,ENV.SECRET_KEY) as JwtPayload;
}