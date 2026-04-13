"use client";

import DashboardLayout from "@/app/components/layout/DashboardLayout";


const users = [
  { name: "Arvind", role: "Admin", trust: 80 },
  { name: "Rahul", role: "Member", trust: 50 },
];

export default function UsersPage() {
  return (
    <DashboardLayout>
      <h1 className="text-xl font-bold mb-4">Users</h1>

      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th>Role</th>
              <th>Trust Score</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{u.name}</td>
                <td>{u.role}</td>
                <td>{u.trust}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}