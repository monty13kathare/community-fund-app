"use client";

import { useRouter } from "next/navigation";
import Input from "../../ui/Input";

export default function StepBank({ form, setForm, prev }: any) {
  const router = useRouter();

  const handleSubmit = () => {
    // API call later
    console.log("Form Submitted", form);

    router.push("/dashboard");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Bank Details</h2>

      <Input
        label="Bank Account Number"
        value={form.bankAccount}
        onChange={(v) => setForm({ ...form, bankAccount: v })}
      />

      <Input
        label="IFSC Code"
        value={form.ifsc}
        onChange={(v) => setForm({ ...form, ifsc: v.toUpperCase() })}
      />

      <div className="flex gap-2">
        <button onClick={prev} className="w-1/2 border py-3 rounded-xl">
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="w-1/2 bg-green-600 text-white py-3 rounded-xl"
        >
          Submit
        </button>
      </div>
    </div>
  );
}