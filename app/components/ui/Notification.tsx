"use client";

export default function Notification({
  message,
  type = "success",
}: {
  message: string;
  type?: "success" | "error";
}) {
  const bg =
    type === "success" ? "bg-green-500" : "bg-red-500";

  return (
    <div className={`fixed bottom-4 right-4 text-white px-4 py-2 rounded shadow ${bg}`}>
      {message}
    </div>
  );
}