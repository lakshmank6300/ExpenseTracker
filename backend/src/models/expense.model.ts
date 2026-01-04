import {Schema,model,Document,Types} from 'mongoose';

export interface IExpense extends Document{
    userId : Types.ObjectId;
    amount:number;
    category : string;
    item:string;
    time:string;
    date: string;
    createdAt: Date;
    updatedAt: Date;
}

const expenseSchema = new Schema<IExpense>({
    userId : {type:Schema.Types.ObjectId,ref : 'User',required:true},
    amount : {type : Number,required : true},
    category: {type : String, required: true},
    item: {type : String, required: true},
    time: { type : String,required : true},
    date : {type : String,required : true},
},{timestamps : true});

export const Expense = model<IExpense>('Expense',expenseSchema);

