export default function GroupCard() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-bold text-lg">Friends Group</h3>

      <p className="text-sm text-gray-500">Monthly Contribution: ₹1000</p>

      <div className="mt-2">
        <p className="text-sm">Total Pool: ₹50,000</p>
        <p className="text-sm text-red-500">Pending: ₹10,000</p>
      </div>

      <button className="mt-3 bg-black text-white px-3 py-1 rounded">
        View Details
      </button>
    </div>
  );
}