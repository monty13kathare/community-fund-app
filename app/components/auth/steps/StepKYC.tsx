import Input from "../../ui/Input";

export default function StepKYC({ form, setForm, next, prev }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">KYC Details</h2>

      <Input
        label="Aadhaar Number"
        value={form.aadhar}
        onChange={(v) => setForm({ ...form, aadhar: v })}
      />

      <Input
        label="PAN Card"
        value={form.pan}
        onChange={(v) => setForm({ ...form, pan: v.toUpperCase() })}
      />

      <div className="flex gap-2">
        <button onClick={prev} className="w-1/2 border py-3 rounded-xl">
          Back
        </button>
        <button
          onClick={next}
          className="w-1/2 bg-black text-white py-3 rounded-xl"
        >
          Next
        </button>
      </div>
    </div>
  );
}