export default function TransactionList() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Transactions</h3>

      <ul className="space-y-2 text-sm">
        <li className="flex justify-between">
          <span>Arvind paid</span>
          <span>₹1000</span>
        </li>

        <li className="flex justify-between">
          <span>Rahul borrowed</span>
          <span className="text-red-500">₹5000</span>
        </li>
      </ul>
    </div>
  );
}