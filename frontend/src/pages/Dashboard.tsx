import { useEffect, useState, type JSX } from "react";
import { getExpenses } from '../api';

interface Expense {
  _id: string;
  amount: number;
  category: string;
  item: string;
  date: string;
  time: string;      
  createdAt: string; 
}

interface Summary {
  today: number;
  month: number;
  total: number;
}

export default function Dashboard(): JSX.Element {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<Summary>({
    today: 0,
    month: 0,
    total: 0,
  });

  useEffect(() => {
    const loadExpenses = async (): Promise<void> => {
      const res = await getExpenses();
      const data: Expense[] = res.expenses

      setExpenses(data);
      calculateSummary(data);
    };
    loadExpenses();
  }, []);



  const calculateSummary = (data: Expense[]): void => {
    const todayStr = new Date().toISOString().split("T")[0];
    const now = new Date();

    let today = 0;
    let month = 0;
    let total = 0;

    data.forEach((e) => {
      total += e.amount;

      if (e.date === todayStr) {
        today += e.amount;
      }

      const d = new Date(e.date);
      if (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      ) {
        month += e.amount;
      }
    });

    setSummary({ today, month, total });
  };

  const recentExpenses: Expense[] = [...expenses].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-1 bg-gray-100">
      <div className="w-full max-w-5xl p-6 mx-auto">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">Dashboard</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <StatCard label="Today" value={summary.today} />
          <StatCard label="This Month" value={summary.month} />
          <StatCard label="Total" value={summary.total} />
        </div>
        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">All Expenses</h3>
          <ul className="space-y-3 max-h-96 overflow-y-auto">
            {recentExpenses.map((e) => (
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
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
}

function StatCard({ label, value }: StatCardProps){
  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-gray-900">
        ₹{value.toFixed(2)}
      </p>
    </div>
  );
}