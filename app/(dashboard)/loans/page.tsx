"use client";

import DashboardLayout from "@/app/components/layout/DashboardLayout";


const loans = [
  { user: "Rahul", amount: 5000, status: "Pending" },
  { user: "Arvind", amount: 10000, status: "Approved" },
];

export default function LoansPage() {
  return (
    <DashboardLayout>
      <h1 className="text-xl font-bold mb-4">Loans</h1>

      <div className="space-y-4">
        {loans.map((loan, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow">
            <div className="flex justify-between">
              <span>{loan.user}</span>
              <span className="text-sm">{loan.status}</span>
            </div>
            <p className="text-lg font-bold">₹{loan.amount}</p>

            <div className="mt-2 flex gap-2">
              <button className="bg-green-500 text-white px-3 py-1 rounded">
                Approve
              </button>
              <button className="bg-red-500 text-white px-3 py-1 rounded">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}