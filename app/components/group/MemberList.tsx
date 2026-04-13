export default function MemberList() {
  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-semibold mb-2">Members</h3>

      <ul className="space-y-2">
        <li className="flex justify-between">
          <span>Arvind</span>
          <span className="text-green-600">Paid</span>
        </li>

        <li className="flex justify-between">
          <span>Rahul</span>
          <span className="text-red-500">Pending</span>
        </li>
      </ul>
    </div>
  );
}