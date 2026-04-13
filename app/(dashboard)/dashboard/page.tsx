import DashboardLayout from "@/app/components/layout/DashboardLayout";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card title="Total Groups" value="5" />
        <Card title="Total Users" value="20" />
        <Card title="Active Loans" value="3" />
        <Card title="Total Amount" value="₹1,20,000" />
      </div>

      {/* Activity */}
      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="font-semibold mb-3">Recent Activity</h2>
        <ul className="text-sm space-y-2">
          <li>Arvind paid ₹1000</li>
          <li>Rahul requested loan ₹5000</li>
        </ul>
      </div>
    </DashboardLayout>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}