export default function RepaymentProgress({
  total,
  paid,
}: {
  total: number;
  paid: number;
}) {
  const percent = Math.min((paid / total) * 100, 100);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex justify-between text-sm mb-1">
        <span>Repayment Progress</span>
        <span>{Math.round(percent)}%</span>
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <div
          className="bg-green-500 h-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex justify-between text-xs mt-2">
        <span>₹{paid} paid</span>
        <span>₹{total} total</span>
      </div>
    </div>
  );
}