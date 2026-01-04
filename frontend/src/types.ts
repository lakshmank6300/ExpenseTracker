// types.ts
export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    result: {
        user: User;
        token: string;
    };
}

export interface Expense {
    _id: string;
    amount: number;
    category: string;
    item: string;
    time: string;
    date: string;
    createdAt: string;
}

export interface ExpensesResponse {
    message: string;
    expenses: Expense[];
}

export interface AddExpenseResponse {
    message: string;
    expense: Expense;
}

export interface ExpenseFormData {
  amount: string;
  category: string;
  item: string;
  date: string;
  time: string;
}

export interface AddExpensePayload {
  amount: number;
  category: string;
  item: string;
  date: string;
  time: string;
}
