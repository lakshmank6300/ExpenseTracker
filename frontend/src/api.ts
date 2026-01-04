import type { AuthResponse, ExpensesResponse, AddExpenseResponse } from './types';

const API_BASE = 'http://localhost:5000/api';

export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    return res.json();
};

export const signup = async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    });
    return res.json();
};

export const getExpenses = async (): Promise<ExpensesResponse> => {
    const res = await fetch(`${API_BASE}/expenses`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    return res.json();
};

export const addExpense = async (expense: { amount: number; category: string; item: string; date: string; time: string }): Promise<AddExpenseResponse> => {
    const res = await fetch(`${API_BASE}/expenses/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(expense)
    });
    return res.json();
};

export const getTodayExpenses = async (): Promise<ExpensesResponse> => {
    const res = await fetch(`${API_BASE}/expenses/today`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    return res.json();
};