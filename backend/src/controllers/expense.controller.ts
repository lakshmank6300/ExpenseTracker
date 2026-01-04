import { Request,Response } from "express";
import { AuthRequest } from "../types/api";
import { Expense } from "../models/expense.model";
import { Types } from "mongoose";

export const getExpenses :any= async (req: AuthRequest, res: Response) => {
    const userId = new Types.ObjectId(req.user!.userId);
    try{
        const expenses = await Expense.find({ userId }).sort({ date: -1 });
        res.status(200).json({message:"Expenses retreived",expenses});
    }catch(error){
        res.status(500).json({message:"Internal Server Error"});
    }
}

export const addExpense :any= async (req: AuthRequest, res: Response) => {
    const userId = new Types.ObjectId(req.user!.userId);
    const data = req.body;
    try{
        const expense = await Expense.create({...data,userId});
        res.status(200).json({message:"Expense added Successfully",expense});
    }catch(error){
        res.status(500).json({message:"Internal Server Error"});
    }
}

export const getTodayExpenses:any = async (req: AuthRequest, res: Response) => {
    const userId = new Types.ObjectId(req.user!.userId);
    const data = req.body;
    try{
        const today:string = new Date().toISOString().split('T')[0]!;
        const expenses =  await Expense.find({ userId, date: today });
        res.status(200).json({message:"Expense added Successfully",expenses});
    }catch(error){
        res.status(500).json({message:"Internal Server Error"});
    }
}


