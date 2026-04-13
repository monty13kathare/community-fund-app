"use client";

import DashboardLayout from "@/app/components/layout/DashboardLayout";


const transactions = [
  { type: "Paid", user: "Arvind", amount: 1000 },
  { type: "Borrowed", user: "Rahul", amount: 5000 },
];

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-xl font-bold mb-4">Transactions</h1>

      <div className="bg-white rounded-2xl shadow">
        <ul>
          {transactions.map((t, i) => (
            <li key={i} className="flex justify-between p-3 border-b">
              <span>
                {t.user} - {t.type}
              </span>
              <span
                className={
                  t.type === "Paid" ? "text-green-600" : "text-red-500"
                }
              >
                ₹{t.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DashboardLayout>
  );
}