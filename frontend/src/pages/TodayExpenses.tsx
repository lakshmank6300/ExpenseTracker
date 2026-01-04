
import { useEffect, useState, type JSX } from "react";
import { getTodayExpenses } from "../api";
import type { Expense } from "../types";


export default function Today(): JSX.Element {
  const [today, setToday] = useState<string>("");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect((): void => {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setToday(formatted);

    loadTodayExpenses();
  }, []);

  const loadTodayExpenses = async (): Promise<void> => {
    try {
      const data = await getTodayExpenses();
      setExpenses(data.expenses);
    } catch (error) {
      console.error("Failed to fetch today expenses", error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl rounded-lg bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Today</h2>
          <span className="text-sm text-gray-500">{today}</span>
        </div>
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <p className="text-gray-500">Loading...</p>
          </div>
        ) : expenses.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded border border-dashed border-gray-300">
            <p className="text-gray-500">No expenses added for today</p>
          </div>
        ) : (
          <ul className="space-y-3 max-h-96 overflow-y-auto">
            {expenses.map((e) => (
              <li
                key={e._id}
                className="flex items-center justify-between rounded border p-3"
              >
                <div>
                  <div className="font-medium text-gray-800">
                    {e.item}
                  </div>
                  <div className="text-sm text-gray-500">
                    {e.category} • {e.date} • {e.time}
                  </div>
                </div>
                <div className="text-lg font-semibold text-gray-900">
                  ₹{e.amount.toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}