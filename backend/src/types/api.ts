import { Request } from "express";

export interface AuthRequest extends Request{
    user:{
        userId?:string;
    };
}

export interface ApiResponse<T>{
    success: boolean,
    message:string,
    data?:T
}