import { addExpense } from '../api';
import { useState, useEffect, type JSX } from "react";
import type {ExpenseFormData} from "../types";
import type { AddExpensePayload } from "../types";
export default function AddExpense(): JSX.Element {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: "",
    category: "",
    item: "",
    date: "",
    time: "",
  });

  useEffect((): void => {
    const today = new Date().toISOString().split("T")[0];
    setFormData((prev) => ({ ...prev, date: today }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async ( e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (Number(formData.amount) <= 0) {
      alert("Amount must be greater than 0");
      return;
    }
    const payload: AddExpensePayload = {
      amount: formData.amount ? parseFloat(formData.amount) : 0,
      category: formData.category,
      item: formData.item,
      date: formData.date,
      time: formData.time,
    };

    try {
      await addExpense(payload);
        alert("Expense added");
        const today = new Date().toISOString().split("T")[0];
        setFormData({
          amount: "",
          category: "",
          item: "",
          date: today,
          time: "",
        });
    } catch {
      alert("Failed to add expense");
    }
  };

  const categories: string[] = [
    "Groceries",
    "Food",
    "Transport",
    "Utilities",
    "Rent",
    "Others",
  ];

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Add Expense</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="number" name="amount" placeholder="Amount" value={formData.amount} onChange={handleChange} step="0.01" required className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"/>

          <select name="category" value={formData.category} onChange={handleChange} required className="w-full rounded border border-gray-300 bg-white px-3 py-2 focus:border-blue-500 focus:outline-none">
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input type="text" name="item" placeholder="Enter item name" value={formData.item} onChange={handleChange} required className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"/>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"/>
          <input type="time" name="time" value={formData.time} onChange={handleChange} required className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"/>

          <button type="submit" className="w-full rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700">
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}